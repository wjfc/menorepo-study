import { del, get, post, put } from '@/utils/request/index'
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

export interface UserItem {
	id: number
	username: string
	name: string
	age: number
	roleIds?: number[]
	roles?: RoleItem[]
}

export interface UserPageParams {
	pageNum: number
	pageSize: number
}

export interface UserPageResult {
	list: UserItem[]
	total: number
	pageNum: number
	pageSize: number
}

export interface UserPayload {
	username: string
	name: string
	age: number
	password?: string
}

export interface RoleItem {
	id: number
	roleName: string
	roleCode: string
	description?: string
	status: number
}

export interface AssignUserRolesPayload {
	roleIds: number[]
}

export function login(data: LoginParams) {
	return post<LoginResult, LoginParams>('/login', data)
}

export function getUserPermissionData(userId: string) {
	return get<BackendMenu[]>(`/users/${userId}/menus`)
}

export function getUserPage(params: UserPageParams) {
	return get<UserPageResult>('/users/page', {
		params,
	})
}

export function getUser(id: number) {
	return get<UserItem>(`/users/${id}`)
}

export function createUser(data: UserPayload) {
	return post<UserItem, UserPayload>('/users', data)
}

export function updateUser(id: number, data: UserPayload) {
	return put<UserItem, UserPayload>(`/users/${id}`, data)
}

export function deleteUser(id: number) {
	return del<void>(`/users/${id}`)
}

export function getRoleList() {
	return get<RoleItem[]>('/roles')
}

export function assignRolesToUser(userId: number, data: AssignUserRolesPayload) {
	return post<void, AssignUserRolesPayload>(`/users/${userId}/roles`, data)
}
