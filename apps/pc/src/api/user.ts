import { get, post } from '@/utils/request/index'
import type { BackendMenu } from '@/router/types'

export interface LoginParams {
	username: string
	password: string
}

export interface user {
	id: number
	username: string
	name: string
	age: number
}

export interface LoginResult {
	token: string
	user: user
}

export function login(data: LoginParams) {
	return post<LoginResult, LoginParams>('/login', data)
}

export function getUserPermissionData(userId: string) {
	return get<BackendMenu[]>(`/users/${userId}/menus`)
}
