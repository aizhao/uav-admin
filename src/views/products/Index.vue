<template>
  <div class="products-page">
    <el-card>
      <div class="toolbar">
        <el-button type="primary" icon="Plus" @click="handleAdd">新增商品</el-button>
        <div class="search-box">
          <el-input
            v-model="searchKeyword"
            placeholder="搜索商品名称"
            prefix-icon="Search"
            clearable
            @clear="loadProducts"
            @keyup.enter="loadProducts"
            style="width: 300px; margin-right: 10px;"
          />
          <el-button icon="Search" @click="loadProducts">搜索</el-button>
        </div>
      </div>
      
      <el-table
        :data="products"
        v-loading="loading"
        style="width: 100%; margin-top: 20px;"
        stripe
      >
        <el-table-column prop="id" label="ID" width="80" />
        <el-table-column label="图片" width="100">
          <template #default="{ row }">
            <el-image
              :src="row.image"
              fit="cover"
              style="width: 60px; height: 60px; border-radius: 4px;"
            />
          </template>
        </el-table-column>
        <el-table-column prop="name" label="商品名称" />
        <el-table-column prop="price" label="价格" width="120">
          <template #default="{ row }">
            ¥{{ row.price }}
          </template>
        </el-table-column>
        <el-table-column prop="stock" label="库存" width="100" />
        <el-table-column prop="sales" label="销量" width="100" />
        <el-table-column prop="status" label="状态" width="100">
          <template #default="{ row }">
            <el-tag :type="row.status === 1 ? 'success' : 'info'">
              {{ row.status === 1 ? '上架' : '下架' }}
            </el-tag>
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
        @size-change="loadProducts"
        @current-change="loadProducts"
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
        <el-form-item label="商品名称" prop="name">
          <el-input v-model="formData.name" />
        </el-form-item>
        
        <el-form-item label="商品主图" prop="image">
          <ImageUpload
            v-model="formData.image"
            type="product"
            :limit="1"
          />
          <div class="form-tip">主图：用于列表展示，建议尺寸800x800px</div>
        </el-form-item>
        
        <el-form-item label="商品详情图" prop="images">
          <ImageUpload
            v-model="formData.images"
            type="product"
            :limit="20"
            :multiple="true"
          />
          <div class="form-tip">详情图：商品轮播和详细介绍，最多20张，建议尺寸800x800px</div>
        </el-form-item>
        
        <el-form-item label="价格" prop="price">
          <el-input-number v-model="formData.price" :min="0" :precision="2" />
        </el-form-item>
        
        <el-form-item label="原价" prop="originalPrice">
          <el-input-number v-model="formData.originalPrice" :min="0" :precision="2" />
          <div class="form-tip">选填，用于显示划线价格</div>
        </el-form-item>
        
        <el-form-item label="库存" prop="stock">
          <el-input-number v-model="formData.stock" :min="0" />
        </el-form-item>
        
        <el-form-item label="分类" prop="categoryId">
          <el-select v-model="formData.categoryId" placeholder="请选择分类">
            <el-option label="消费级无人机" :value="1" />
            <el-option label="工业无人机" :value="2" />
            <el-option label="竞速无人机" :value="3" />
            <el-option label="竞速无人机" :value="4" />
            <el-option label="配件" :value="5" />
          </el-select>
        </el-form-item>
        
        <el-form-item label="商品描述" prop="description">
          <el-input v-model="formData.description" type="textarea" :rows="4" />
        </el-form-item>
        
        <el-form-item label="3D模型URL" prop="model3dUrl">
          <el-input v-model="formData.model3dUrl" placeholder="选填，用于3D展示" />
        </el-form-item>
        
        <el-form-item label="是否热门" prop="isHot">
          <el-switch v-model="formData.isHot" :active-value="1" :inactive-value="0" />
        </el-form-item>
        
        <el-form-item label="排序" prop="sort">
          <el-input-number v-model="formData.sort" :min="0" />
          <div class="form-tip">数字越大越靠前</div>
        </el-form-item>
        
        <el-form-item label="商品参数">
          <div class="params-container">
            <div v-for="(param, index) in formData.params" :key="index" class="param-item">
              <el-select 
                v-model="param.name" 
                placeholder="选择参数名" 
                style="width: 150px"
                @change="onParamNameChange(index)"
              >
                <el-option label="飞行时间" value="飞行时间" />
                <el-option label="最大速度" value="最大速度" />
                <el-option label="图传距离" value="图传距离" />
                <el-option label="相机像素" value="相机像素" />
                <el-option label="视频分辨率" value="视频分辨率" />
                <el-option label="重量" value="重量" />
                <el-option label="最大飞行高度" value="最大飞行高度" />
                <el-option label="抗风等级" value="抗风等级" />
                <el-option label="工作温度" value="工作温度" />
                <el-option label="充电时间" value="充电时间" />
              </el-select>
              <el-input 
                v-model="param.value" 
                placeholder="输入数值" 
                style="width: 120px; margin: 0 10px" 
              />
              <span class="param-unit">{{ getParamUnit(param.name) }}</span>
              <el-button type="danger" size="small" @click="removeParam(index)" icon="Delete" style="margin-left: 10px">删除</el-button>
            </div>
            <el-button type="primary" size="small" @click="addParam" icon="Plus">添加参数</el-button>
          </div>
          <div class="form-tip">添加商品的技术参数，输入数值即可，单位会自动添加</div>
        </el-form-item>
        
        <el-form-item label="状态" prop="status">
          <el-radio-group v-model="formData.status">
            <el-radio :value="1">上架</el-radio>
            <el-radio :value="0">下架</el-radio>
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
import { productApi } from '../../utils/api'
import ImageUpload from '../../components/ImageUpload.vue'

const loading = ref(false)
const products = ref([])
const searchKeyword = ref('')

const pagination = reactive({
  page: 1,
  pageSize: 10,
  total: 0
})

const dialogVisible = ref(false)
const dialogTitle = ref('新增商品')
const isEdit = ref(false)
const submitLoading = ref(false)
const formRef = ref()

const formData = reactive({
  id: null,
  name: '',
  image: '',
  images: [],  // 商品详情图
  price: 0,
  originalPrice: 0,
  stock: 0,
  categoryId: null,
  description: '',
  model3dUrl: '',
  isHot: 0,
  sort: 0,
  status: 1,
  params: []  // 商品参数
})

const formRules = {
  name: [{ required: true, message: '请输入商品名称', trigger: 'blur' }],
  image: [{ required: true, message: '请上传商品主图', trigger: 'change' }],
  price: [{ required: true, message: '请输入价格', trigger: 'blur' }],
  categoryId: [{ required: true, message: '请选择分类', trigger: 'change' }]
}

const loadProducts = async () => {
  loading.value = true
  try {
    const params = {
      page: pagination.page,
      pageSize: pagination.pageSize
    }
    if (searchKeyword.value) {
      params.keyword = searchKeyword.value
    }
    
    const res = await productApi.getProductList(params)
    products.value = res.data.list || []
    pagination.total = res.data.total || 0
  } catch (error) {
    console.error('加载商品失败:', error)
  } finally {
    loading.value = false
  }
}

const handleAdd = () => {
  isEdit.value = false
  dialogTitle.value = '新增商品'
  Object.assign(formData, {
    id: null,
    name: '',
    image: '',
    images: [],
    price: 0,
    originalPrice: 0,
    stock: 0,
    categoryId: null,
    description: '',
    model3dUrl: '',
    isHot: 0,
    sort: 0,
    status: 1,
    params: []
  })
  dialogVisible.value = true
}

// 参数单位映射
const paramUnits = {
  '飞行时间': '分钟',
  '最大速度': 'km/h',
  '图传距离': '公里',
  '相机像素': '万',
  '视频分辨率': '',
  '重量': 'g',
  '最大飞行高度': '米',
  '抗风等级': '级',
  '工作温度': '℃',
  '充电时间': '分钟'
}

// 获取参数单位
const getParamUnit = (paramName) => {
  return paramUnits[paramName] || ''
}

// 参数名变化时的处理
const onParamNameChange = (index) => {
  // 当参数名改变时，可以在这里做额外处理
  // 目前只需要显示单位即可
}

// 添加参数
const addParam = () => {
  formData.params.push({
    name: '',
    value: ''
  })
}

// 删除参数
const removeParam = (index) => {
  formData.params.splice(index, 1)
}

const handleEdit = (row) => {
  isEdit.value = true
  dialogTitle.value = '编辑商品'
  
  console.log('========== 编辑商品 ==========')
  console.log('商品数据:', row)
  console.log('主图:', row.image)
  console.log('详情图数组:', row.images)
  console.log('详情图数量:', row.images ? row.images.length : 0)
  
  // 逐个字段赋值，确保响应式更新
  formData.id = row.id
  formData.name = row.name
  formData.image = row.image || ''
  formData.price = row.price || 0
  formData.originalPrice = row.originalPrice || 0
  formData.stock = row.stock || 0
  formData.categoryId = row.categoryId || null
  formData.description = row.description || ''
  formData.model3dUrl = row.model3dUrl || ''
  formData.isHot = row.isHot || 0
  formData.sort = row.sort || 0
  formData.status = row.status !== undefined ? row.status : 1
  
  // 清空并重新填充 images 数组，确保响应式更新
  formData.images.length = 0
  if (row.images && Array.isArray(row.images)) {
    row.images.forEach(img => {
      formData.images.push(img)
    })
  }
  
  // 清空并重新填充 params 数组
  formData.params.length = 0
  if (row.params && Array.isArray(row.params)) {
    row.params.forEach(param => {
      // 从保存的值中提取纯数值（去掉单位）
      const unit = getParamUnit(param.name)
      let value = param.value
      if (unit && value.endsWith(` ${unit}`)) {
        // 去掉末尾的单位部分
        value = value.substring(0, value.length - unit.length - 1)
      }
      formData.params.push({
        name: param.name,
        value: value
      })
    })
  }
  
  console.log('表单数据:', JSON.parse(JSON.stringify(formData)))
  console.log('表单主图:', formData.image)
  console.log('表单详情图:', formData.images)
  console.log('表单详情图长度:', formData.images.length)
  
  // 延迟打开对话框，确保数据已更新
  setTimeout(() => {
    dialogVisible.value = true
  }, 100)
}

const handleDelete = async (row) => {
  await ElMessageBox.confirm('确定要删除该商品吗？', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  })
  
  try {
    await productApi.deleteProduct(row.id)
    ElMessage.success('删除成功')
    loadProducts()
  } catch (error) {
    console.error('删除失败:', error)
  }
}

const handleSubmit = async () => {
  await formRef.value.validate()
  
  console.log('========== 提交商品数据 ==========')
  console.log('表单数据:', JSON.stringify(formData, null, 2))
  console.log('详情图数组:', formData.images)
  console.log('详情图数量:', formData.images ? formData.images.length : 0)
  
  // 处理参数：将数值和单位组合
  const submitData = {
    ...formData,
    params: formData.params.map(param => {
      const unit = getParamUnit(param.name)
      return {
        name: param.name,
        value: unit ? `${param.value} ${unit}` : param.value  // 数值 + 单位
      }
    })
  }
  
  submitLoading.value = true
  try {
    if (isEdit.value) {
      await productApi.updateProduct(submitData.id, submitData)
      ElMessage.success('更新成功')
    } else {
      await productApi.createProduct(submitData)
      ElMessage.success('创建成功')
    }
    dialogVisible.value = false
    loadProducts()
  } catch (error) {
    console.error('提交失败:', error)
  } finally {
    submitLoading.value = false
  }
}

onMounted(() => {
  loadProducts()
})
</script>

<style scoped lang="scss">
.products-page {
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

.params-container {
  .param-item {
    display: flex;
    align-items: center;
    margin-bottom: 10px;
    
    .param-unit {
      min-width: 60px;
      color: #606266;
      font-size: 14px;
      font-weight: 500;
    }
  }
}
</style>
