import {apiClient} from './config';
import router from '@/router';
import {showToast} from '@/utils';
import {readMe} from '@directus/sdk';

export const isAuthenticated = async () => {
    try {
        return await apiClient.request(readMe({
          fields: ['id', 'first_name', 'last_name', 'email', 'avatar'],
        }));
    } catch (error: any) {
        return false;
    }
}

export const login = async (email: string, password: string) => {
    try {
        const response = await apiClient.login(email, password);
        if (response?.access_token) {
            await apiClient.setToken(response?.access_token);
            await router.push('/');
        }
        return response;
    } catch (error) {
        await showToast('top', 'Login failed');
        return false;
    }
}

export const getUserProfile = async () => {
    try {
        const res = await apiClient.request(readMe({fields: ['*', 'avatar.*, organization.*']}));
        return res;
    } catch (error) {
        return false;
    }
}
