<template>
  <div class="community-page">
    <el-card>
      <div class="toolbar">
        <el-input
          v-model="searchKeyword"
          placeholder="搜索帖子标题"
          prefix-icon="Search"
          clearable
          @clear="loadPosts"
          @keyup.enter="loadPosts"
          style="width: 300px;"
        />
        <el-button icon="Search" @click="loadPosts">搜索</el-button>
      </div>
      
      <el-table
        :data="posts"
        v-loading="loading"
        style="width: 100%; margin-top: 20px;"
        stripe
      >
        <el-table-column prop="id" label="ID" width="80" />
        <el-table-column prop="title" label="标题" />
        <el-table-column prop="username" label="发布者" width="120" />
        <el-table-column prop="categoryName" label="分类" width="120" />
        <el-table-column prop="likeCount" label="点赞数" width="100" />
        <el-table-column prop="commentCount" label="评论数" width="100" />
        <el-table-column prop="createdAt" label="发布时间" width="180">
          <template #default="{ row }">
            {{ formatDate(row.createdAt) }}
          </template>
        </el-table-column>
        <el-table-column label="操作" width="180" fixed="right">
          <template #default="{ row }">
            <el-button link type="primary" size="small" @click="handleViewDetail(row)">查看</el-button>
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
        @size-change="loadPosts"
        @current-change="loadPosts"
        style="margin-top: 20px; justify-content: flex-end;"
      />
    </el-card>
    
    <!-- 帖子详情对话框 -->
    <el-dialog v-model="detailVisible" title="帖子详情" width="700px">
      <el-descriptions :column="2" border v-if="currentPost">
        <el-descriptions-item label="标题" :span="2">{{ currentPost.title }}</el-descriptions-item>
        <el-descriptions-item label="发布者">{{ currentPost.username }}</el-descriptions-item>
        <el-descriptions-item label="分类">{{ currentPost.categoryName }}</el-descriptions-item>
        <el-descriptions-item label="点赞数">{{ currentPost.likeCount }}</el-descriptions-item>
        <el-descriptions-item label="评论数">{{ currentPost.commentCount }}</el-descriptions-item>
        <el-descriptions-item label="发布时间" :span="2">
          {{ formatDate(currentPost.createdAt) }}
        </el-descriptions-item>
        <el-descriptions-item label="内容" :span="2">
          <div class="content-box">{{ currentPost.content }}</div>
        </el-descriptions-item>
      </el-descriptions>
      
      <div v-if="currentPost?.images?.length" style="margin-top: 20px;">
        <h4>图片</h4>
        <div class="image-grid">
          <el-image
            v-for="(img, index) in currentPost.images"
            :key="index"
            :src="img"
            fit="cover"
            style="width: 100px; height: 100px; border-radius: 4px;"
            :preview-src-list="currentPost.images"
            :initial-index="index"
          />
        </div>
      </div>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { communityApi } from '../../utils/api'

const loading = ref(false)
const posts = ref([])
const searchKeyword = ref('')

const pagination = reactive({
  page: 1,
  pageSize: 10,
  total: 0
})

const detailVisible = ref(false)
const currentPost = ref(null)

const formatDate = (dateStr) => {
  if (!dateStr) return '-'
  const date = new Date(dateStr)
  return date.toLocaleString('zh-CN')
}

const loadPosts = async () => {
  loading.value = true
  try {
    const params = {
      page: pagination.page,
      pageSize: pagination.pageSize
    }
    if (searchKeyword.value) {
      params.keyword = searchKeyword.value
    }
    
    const res = await communityApi.getPostList(params)
    posts.value = res.data.list || []
    pagination.total = res.data.total || 0
  } catch (error) {
    console.error('加载帖子失败:', error)
  } finally {
    loading.value = false
  }
}

const handleViewDetail = async (row) => {
  try {
    const res = await communityApi.getPostDetail(row.id)
    currentPost.value = res.data
    detailVisible.value = true
  } catch (error) {
    console.error('加载帖子详情失败:', error)
  }
}

const handleDelete = async (row) => {
  await ElMessageBox.confirm('确定要删除该帖子吗？', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  })
  
  try {
    await communityApi.deletePost(row.id)
    ElMessage.success('删除成功')
    loadPosts()
  } catch (error) {
    console.error('删除失败:', error)
  }
}

onMounted(() => {
  loadPosts()
})
</script>

<style scoped lang="scss">
.community-page {
  .toolbar {
    display: flex;
    gap: 10px;
  }
  
  .content-box {
    max-height: 200px;
    overflow-y: auto;
    white-space: pre-wrap;
    word-break: break-all;
  }
  
  .image-grid {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
    margin-top: 10px;
  }
}
</style>
