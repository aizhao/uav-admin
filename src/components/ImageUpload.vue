<template>
  <div class="image-upload">
    <el-upload
      :action="uploadUrl"
      :headers="uploadHeaders"
      :data="uploadData"
      :file-list="fileList"
      :limit="limit"
      :on-success="handleSuccess"
      :on-error="handleError"
      :on-remove="handleRemove"
      :before-upload="beforeUpload"
      :list-type="listType"
      :accept="accept"
      :multiple="multiple"
    >
      <template v-if="listType === 'picture-card'">
        <el-icon><Plus /></el-icon>
      </template>
      <template v-else>
        <el-button type="primary">
          <el-icon><Upload /></el-icon>
          点击上传
        </el-button>
      </template>
      <template #tip v-if="showTip">
        <div class="el-upload__tip">
          只能上传 {{ accept }} 文件，且不超过 {{ maxSize }}MB
        </div>
      </template>
    </el-upload>
  </div>
</template>

<script setup>
import { ref, computed, watch } from 'vue'
import { ElMessage } from 'element-plus'
import { Plus, Upload } from '@element-plus/icons-vue'

const props = defineProps({
  // v-model 绑定的值，单图为字符串，多图为数组
  modelValue: {
    type: [String, Array],
    default: ''
  },
  // 图片类型：avatar, product, post, hotspot, common
  type: {
    type: String,
    default: 'common'
  },
  // 最大上传数量
  limit: {
    type: Number,
    default: 1
  },
  // 最大文件大小（MB）
  maxSize: {
    type: Number,
    default: 10
  },
  // 列表类型
  listType: {
    type: String,
    default: 'picture-card'
  },
  // 接受的文件类型
  accept: {
    type: String,
    default: 'image/jpeg,image/jpg,image/png,image/gif,image/webp'
  },
  // 是否支持多选
  multiple: {
    type: Boolean,
    default: false
  },
  // 是否显示提示
  showTip: {
    type: Boolean,
    default: true
  }
})

const emit = defineEmits(['update:modelValue', 'change'])

const uploadUrl = computed(() => '/api/upload/image')

const uploadHeaders = computed(() => {
  const token = localStorage.getItem('admin_token')
  return {
    Authorization: token ? `Bearer ${token}` : ''
  }
})

const uploadData = computed(() => ({
  type: props.type
}))

const fileList = ref([])

// 监听 modelValue 变化，更新 fileList
watch(() => props.modelValue, (newVal) => {
  console.log('ImageUpload watch triggered, newVal:', newVal)
  console.log('ImageUpload is array:', Array.isArray(newVal))
  console.log('ImageUpload length:', Array.isArray(newVal) ? newVal.length : 'N/A')
  
  if (!newVal || (Array.isArray(newVal) && newVal.length === 0)) {
    fileList.value = []
    console.log('ImageUpload cleared fileList')
    return
  }
  
  if (Array.isArray(newVal)) {
    fileList.value = newVal.map((url, index) => ({
      name: `image-${index}`,
      url: url
    }))
    console.log('ImageUpload updated fileList (array):', fileList.value)
  } else if (typeof newVal === 'string' && newVal) {
    fileList.value = [{
      name: 'image',
      url: newVal
    }]
    console.log('ImageUpload updated fileList (string):', fileList.value)
  } else {
    fileList.value = []
    console.log('ImageUpload cleared fileList (invalid type)')
  }
}, { immediate: true, deep: true })

const beforeUpload = (file) => {
  const isImage = file.type.startsWith('image/')
  const isLtMax = file.size / 1024 / 1024 < props.maxSize
  
  if (!isImage) {
    ElMessage.error('只能上传图片文件!')
    return false
  }
  if (!isLtMax) {
    ElMessage.error(`图片大小不能超过 ${props.maxSize}MB!`)
    return false
  }
  return true
}

const handleSuccess = (response, file, fileList) => {
  if (response.code === 200) {
    ElMessage.success('上传成功')
    updateValue(fileList)
  } else {
    ElMessage.error(response.message || '上传失败')
  }
}

const handleError = (error) => {
  ElMessage.error('上传失败：' + error.message)
}

const handleRemove = (file, fileList) => {
  updateValue(fileList)
}

const updateValue = (fileList) => {
  const urls = fileList
    .filter(file => file.response?.data?.url || file.url)
    .map(file => file.response?.data?.url || file.url)
  
  if (props.limit === 1) {
    const value = urls[0] || ''
    emit('update:modelValue', value)
    emit('change', value)
  } else {
    emit('update:modelValue', urls)
    emit('change', urls)
  }
}
</script>

<style scoped lang="scss">
.image-upload {
  :deep(.el-upload-list__item) {
    transition: all 0.3s;
  }
  
  :deep(.el-upload-list__item:hover) {
    transform: scale(1.05);
  }
}
</style>
