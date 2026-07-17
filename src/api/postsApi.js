import API from './axiosConfig'

export const getPosts = async () => {
  try {
    const response = await API.get('/posts/')
    return response.data
  }
  catch (e) {
    console.error(e)
    return []
  }
}

export const getPost = async (postSlug) => {
  try {
    const response = await API.get(`/posts/${postSlug}`)
    return response.data
  }
  catch (e) {
    console.error(e)
    return {}
  }
}
