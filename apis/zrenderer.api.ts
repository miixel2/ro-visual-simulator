import axios from 'axios'
const baseUrl = process.env.VUE_APP_API_URL
const renderApiUrl = baseUrl + '/render?downloadimage&accesstoken=' + process.env.VUE_APP_API_KEY
const zrenderer = axios.create({
    baseURL: baseUrl,
    headers: {
        'Content-Type': 'application/vnd.api+json',
    },
    timeout: 20000,
})

// Add a request interceptor
zrenderer.interceptors.request.use(
    (config) => {
        // Do something before request is sent
        console.log(config)
        return config
    },
    (error) => {
        // Do something with request error
        return Promise.reject(error)
    },
)

// Add a response interceptor
zrenderer.interceptors.response.use(
    (response) => {
        // Any status code that lie within the range of 2xx cause this function to trigger
        // Do something with response data
        console.log(response)
        // return Promise.resolve(response.data)
        return response.data
    },
    (error) => {
        // Any status codes that falls outside the range of 2xx cause this function to trigger
        // Do something with response error
        return Promise.reject(error)
    },
)

export const renderCharacter = (body: string) => zrenderer.post(renderApiUrl, body)
