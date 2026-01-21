import { useEffect, useState } from 'react'
import axios from 'axios'

function App() {
  const [posts, setPosts] = useState([])
  const [filteredPosts, setFilteredPosts] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const [title, setTitle] = useState('')
  const [body, setBody] = useState('')
  const [creating, setCreating] = useState(false)
  const [successMessage, setSuccessMessage] = useState('')

  const [search, setSearch] = useState('')

  useEffect(() => {
    const fetchPosts = async () => {
      setLoading(true)
      setError('')

      try {
        const response = await axios.get('https://dummyjson.com/posts')
        setPosts(response.data.posts || [])
        setFilteredPosts(response.data.posts || [])
      } catch (err) {
        console.error(err)
        setError('Не удалось загрузить посты')
      } finally {
        setLoading(false)
      }
    }

    fetchPosts()
  }, [])

  useEffect(() => {
    const value = search.toLowerCase()
    const next = posts.filter((post) =>
      post.title.toLowerCase().includes(value)
    )
    setFilteredPosts(next)
  }, [search, posts])

  const handleCreatePost = async (event) => {
    event.preventDefault()
    setSuccessMessage('')
    setError('')

    if (!title.trim() || !body.trim()) {
      setError('Заполните все поля')
      return
    }

    setCreating(true)

    try {
      const response = await axios.post('https://dummyjson.com/posts/add', {
        title: title.trim(),
        body: body.trim(),
        userId: 1,
      })

      const newPost = response.data
      setPosts((prev) => [newPost, ...prev])
      setFilteredPosts((prev) => [newPost, ...prev])
      setSuccessMessage('Пост успешно создан')
      setTitle('')
      setBody('')
    } catch (err) {
      console.error(err)
      setError('Не удалось создать пост')
    } finally {
      setCreating(false)
    }
  }

  const handleDeletePost = (id) => {
    setPosts((prev) => prev.filter((post) => post.id !== id))
    setFilteredPosts((prev) => prev.filter((post) => post.id !== id))
  }

  return (
    <div className="app">
      <div className="container">
        <h1 className="title">Посты с DummyJSON</h1>

        <section className="card">
          <h2 className="section-title">Создать новый пост</h2>

          <form className="form" onSubmit={handleCreatePost}>
            <div className="form-group">
              <label htmlFor="title">Заголовок</label>
              <input
                id="title"
                type="text"
                value={title}
                onChange={(event) => setTitle(event.target.value)}
                placeholder="Введите заголовок"
              />
            </div>

            <div className="form-group">
              <label htmlFor="body">Текст поста</label>
              <textarea
                id="body"
                rows={4}
                value={body}
                onChange={(event) => setBody(event.target.value)}
                placeholder="Введите текст"
              />
            </div>

            <button type="submit" disabled={creating}>
              {creating ? 'Отправка...' : 'Отправить'}
            </button>
          </form>

          {successMessage && (
            <div className="message message-success">{successMessage}</div>
          )}
          {error && <div className="message message-error">{error}</div>}
        </section>

        <section className="card">
          <div className="posts-header">
            <h2 className="section-title">Список постов</h2>

            <input
              type="text"
              className="search-input"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Фильтр по заголовку"
            />
          </div>

          {loading && <p className="info-text">Загрузка постов...</p>}

          {!loading && filteredPosts.length === 0 && (
            <p className="info-text">Посты не найдены</p>
          )}

          <ul className="posts-list">
            {filteredPosts.map((post) => (
              <li key={post.id} className="post-item">
                <div className="post-header">
                  <h3 className="post-title">{post.title}</h3>
                  <button
                    className="delete-button"
                    type="button"
                    onClick={() => handleDeletePost(post.id)}
                  >
                    Удалить
                  </button>
                </div>
                <p className="post-body">{post.body}</p>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  )
}

export default App
