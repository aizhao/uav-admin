<template>
  <div class="hotspots-page">
    <el-card>
      <div class="toolbar">
        <el-button type="primary" icon="Plus" @click="handleAdd">新增资讯</el-button>
        <el-input
          v-model="searchKeyword"
          placeholder="搜索资讯标题"
          prefix-icon="Search"
          clearable
          @clear="loadHotspots"
          @keyup.enter="loadHotspots"
          style="width: 300px;"
        />
        <el-button icon="Search" @click="loadHotspots">搜索</el-button>
      </div>
      
      <el-table
        :data="hotspots"
        v-loading="loading"
        style="width: 100%; margin-top: 20px;"
        stripe
      >
        <el-table-column prop="id" label="ID" width="80" />
        <el-table-column label="封面" width="100">
          <template #default="{ row }">
            <el-image
              :src="row.image"
              fit="cover"
              style="width: 60px; height: 60px; border-radius: 4px;"
            />
          </template>
        </el-table-column>
        <el-table-column prop="title" label="标题" />
        <el-table-column prop="viewCount" label="浏览量" width="100" />
        <el-table-column prop="isHot" label="是否热门" width="100">
          <template #default="{ row }">
            <el-tag :type="row.isHot ? 'danger' : 'info'">
              {{ row.isHot ? '热门' : '普通' }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="createdAt" label="发布时间" width="180">
          <template #default="{ row }">
            {{ formatDate(row.createdAt) }}
          </template>
        </el-table-column>
        <el-table-column label="操作" width="180" fixed="right">
          <template #default="{ row }">
            <el-button link type="primary" size="small" @click="handleEdit(row)">编辑</el-button>
            <el-button link type="danger" size="small" @click="handleDelete(row)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>
      
      <el-pagination
        v-model:current-page="pagination.page"
        v-model:page-size="pagination.pageSize"
        :total="pagination.total"
        :page-sizes="[10, 20, 50, 100]"
        layout="total, sizes, prev, pager, next, jumper"
        @size-change="loadHotspots"
        @current-change="loadHotspots"
        style="margin-top: 20px; justify-content: flex-end;"
      />
    </el-card>
    
    <!-- 添加/编辑对话框 -->
    <el-dialog
      v-model="dialogVisible"
      :title="dialogTitle"
      width="700px"
    >
      <el-form ref="formRef" :model="formData" :rules="formRules" label-width="100px">
        <el-form-item label="标题" prop="title">
          <el-input v-model="formData.title" />
        </el-form-item>
        
        <el-form-item label="封面图" prop="image">
          <ImageUpload
            v-model="formData.image"
            type="hotspot"
            :limit="1"
          />
          <div class="form-tip">封面图：用于列表展示，建议尺寸1200x600px</div>
        </el-form-item>
        
        <el-form-item label="内容图片" prop="images">
          <ImageUpload
            v-model="formData.images"
            type="hotspot"
            :limit="20"
            :multiple="true"
          />
          <div class="form-tip">内容图片：资讯详情展示，最多20张</div>
        </el-form-item>
        
        <el-form-item label="描述" prop="description">
          <el-input v-model="formData.description" type="textarea" :rows="2" placeholder="简短描述，显示在列表中" />
        </el-form-item>
        
        <el-form-item label="内容" prop="content">
          <el-input v-model="formData.content" type="textarea" :rows="8" placeholder="详细内容" />
        </el-form-item>
        
        <el-form-item label="排序" prop="sort">
          <el-input-number v-model="formData.sort" :min="0" />
          <div class="form-tip">数字越大越靠前</div>
        </el-form-item>
        
        <el-form-item label="是否热门" prop="isHot">
          <el-switch v-model="formData.isHot" :active-value="1" :inactive-value="0" />
        </el-form-item>
        
        <el-form-item label="状态" prop="status">
          <el-radio-group v-model="formData.status">
            <el-radio :value="1">发布</el-radio>
            <el-radio :value="0">草稿</el-radio>
          </el-radio-group>
        </el-form-item>
      </el-form>
      
      <template #footer>
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" @click="handleSubmit" :loading="submitLoading">
          确定
        </el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { hotspotApi } from '../../utils/api'
import ImageUpload from '../../components/ImageUpload.vue'

const loading = ref(false)
const hotspots = ref([])
const searchKeyword = ref('')

const pagination = reactive({
  page: 1,
  pageSize: 10,
  total: 0
})

const dialogVisible = ref(false)
const dialogTitle = ref('新增资讯')
const isEdit = ref(false)
const submitLoading = ref(false)
const formRef = ref()

const formData = reactive({
  id: null,
  title: '',
  description: '',
  content: '',
  image: '',
  images: [],  // 内容图片
  sort: 0,
  isHot: 0,
  status: 1
})

const formRules = {
  title: [{ required: true, message: '请输入标题', trigger: 'blur' }],
  image: [{ required: true, message: '请上传封面图', trigger: 'change' }],
  content: [{ required: true, message: '请输入内容', trigger: 'blur' }]
}

const formatDate = (dateStr) => {
  if (!dateStr) return '-'
  const date = new Date(dateStr)
  return date.toLocaleString('zh-CN')
}

const loadHotspots = async () => {
  loading.value = true
  try {
    const params = {
      page: pagination.page,
      pageSize: pagination.pageSize
    }
    if (searchKeyword.value) {
      params.keyword = searchKeyword.value
    }
    
    const res = await hotspotApi.getHotspotList(params)
    hotspots.value = res.data.list || []
    pagination.total = res.data.total || 0
  } catch (error) {
    console.error('加载资讯失败:', error)
  } finally {
    loading.value = false
  }
}

const handleAdd = () => {
  isEdit.value = false
  dialogTitle.value = '新增资讯'
  Object.assign(formData, {
    id: null,
    title: '',
    description: '',
    content: '',
    image: '',
    images: [],
    sort: 0,
    isHot: 0,
    status: 1
  })
  dialogVisible.value = true
}

const handleEdit = (row) => {
  isEdit.value = true
  dialogTitle.value = '编辑资讯'
  Object.assign(formData, {
    ...row,
    images: row.images || []
  })
  dialogVisible.value = true
}

const handleDelete = async (row) => {
  await ElMessageBox.confirm('确定要删除该资讯吗？', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  })
  
  try {
    await hotspotApi.deleteHotspot(row.id)
    ElMessage.success('删除成功')
    loadHotspots()
  } catch (error) {
    console.error('删除失败:', error)
  }
}

const handleSubmit = async () => {
  await formRef.value.validate()
  
  submitLoading.value = true
  try {
    if (isEdit.value) {
      await hotspotApi.updateHotspot(formData.id, formData)
      ElMessage.success('更新成功')
    } else {
      await hotspotApi.createHotspot(formData)
      ElMessage.success('创建成功')
    }
    dialogVisible.value = false
    loadHotspots()
  } catch (error) {
    console.error('提交失败:', error)
  } finally {
    submitLoading.value = false
  }
}

onMounted(() => {
  loadHotspots()
})
</script>

<style scoped lang="scss">
.hotspots-page {
  .toolbar {
    display: flex;
    justify-content: space-between;
    align-items: center;
    
    .search-box {
      display: flex;
      align-items: center;
    }
  }
}

.form-tip {
  font-size: 12px;
  color: #999;
  margin-top: 5px;
}
</style>
