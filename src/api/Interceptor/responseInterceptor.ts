import instance from "../axios";

instance.interceptors.response.use((response)=>{
    return response
}, (error)=>{
    return error
})