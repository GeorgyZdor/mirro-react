const BASE_URL = "http://localhost:8000/api"

class Api {
    token = localStorage.getItem('token')
    async request(url: string, options: any = {}) {
        const headers: any = {}
        if (this.token){
            headers['Authorization'] = `Bearar ${this.token}`
        }
        const response = await fetch(`${BASE_URL}/${url}`, {
            ...options,
            headers,
            credentials: "include"
        });
        const data = await response.json()
        if (response.ok){
            if (response.status === 401) {
                this.logout();
                window.location.href = '/auth';
            }
            throw {status: response.status, data}
        }
        return data;
    }
    async login(data: { email: string, password: string }) {
        const formData = new FormData();
        formData.append("email", data.email);
        formData.append("password", data.password);
        const response = await fetch(`${BASE_URL}/auth/`, {
            method: 'POST',
            body: formData,
            credentials: "include"
        });
        const result = await response.json();
        if (result.code === 200 && result.data?.token) {
            this.token = result.data.token
            localStorage.setItem('token', result)
        }
        return result
    }

    async register(data: { username: string, email: string, password: string }) {
        const formData = new FormData();
        formData.append("username", data.username);
        formData.append("email", data.email);
        formData.append("password", data.password);
        const response = await fetch(`${BASE_URL}/users/`, {
            method: 'POST',
            body: formData,
            credentials: "include"
        });
        return response.json()
    }
    logout() {
        this.token = null
        localStorage.removeItem('token')
    }
    //
    async getBoards(filter: string = 'is_published', sort?: string){
        // let response = await fetch(`${BASE_URL}`)
        let url = `boards/filter=${filter}`
        if (sort)url += `&sort=${sort}`
        return this.request(url)
    }
}
export default new Api();