<template>
	<div class="user-admin">
		<div class="user-toolbar">
			<a-input-search
				v-model:value="keyword"
				allow-clear
				class="search"
				placeholder="搜索用户名、姓名"
			/>
			<a-space wrap>
				<a-button @click="loadUsers">
					<template #icon>
						<ReloadOutlined />
					</template>
					刷新
				</a-button>
				<a-button type="primary" @click="openCreateModal">
					<template #icon>
						<PlusOutlined />
					</template>
					新增用户
				</a-button>
			</a-space>
		</div>

		<a-table
			row-key="id"
			:columns="columns"
			:data-source="filteredUsers"
			:loading="loading"
			:pagination="pagination"
			size="middle"
			@change="handleTableChange"
		>
			<template #bodyCell="{ column, record }">
				<template v-if="column.key === 'username'">
					<a-typography-text strong>{{ record.username }}</a-typography-text>
				</template>

				<template v-if="column.key === 'roles'">
					<a-space v-if="getRoleTags(record).length" wrap size="small">
						<a-tag v-for="role in getRoleTags(record)" :key="role.id" color="blue">
							{{ role.roleName }}
						</a-tag>
					</a-space>
					<span v-else class="muted">未配置</span>
				</template>

				<template v-if="column.key === 'actions'">
					<a-space wrap>
						<a-button type="link" size="small" @click="openRoleModal(record)">
							<template #icon>
								<TeamOutlined />
							</template>
							配置角色
						</a-button>
						<a-button type="link" size="small" @click="openEditModal(record)">
							<template #icon>
								<EditOutlined />
							</template>
							编辑
						</a-button>
						<a-popconfirm
							title="确认删除这个用户？"
							ok-text="删除"
							cancel-text="取消"
							@confirm="handleDelete(record)"
						>
							<a-button type="link" danger size="small">
								<template #icon>
									<DeleteOutlined />
								</template>
								删除
							</a-button>
						</a-popconfirm>
					</a-space>
				</template>
			</template>
		</a-table>

		<a-modal
			v-model:open="modalOpen"
			:title="editingUser ? '编辑用户' : '新增用户'"
			:confirm-loading="submitting"
			width="620px"
			destroy-on-close
			@ok="handleSubmit"
			@cancel="closeModal"
		>
			<a-form ref="formRef" :model="form" :rules="rules" layout="vertical">
				<div class="form-grid">
					<a-form-item label="用户名" name="username">
						<a-input v-model:value="form.username" placeholder="请输入用户名" />
					</a-form-item>
					<a-form-item label="姓名" name="name">
						<a-input v-model:value="form.name" placeholder="请输入姓名" />
					</a-form-item>
					<a-form-item label="年龄" name="age">
						<a-input-number
							v-model:value="form.age"
							:min="0"
							:max="150"
							:precision="0"
							class="full"
						/>
					</a-form-item>
					<a-form-item label="密码" name="password">
						<a-input-password
							v-model:value="form.password"
							:placeholder="editingUser ? '不修改请留空' : '请输入密码'"
						/>
					</a-form-item>
				</div>
			</a-form>
		</a-modal>

		<a-modal
			v-model:open="roleModalOpen"
			title="配置系统角色"
			:confirm-loading="roleSubmitting"
			width="560px"
			destroy-on-close
			@ok="handleRoleSubmit"
			@cancel="closeRoleModal"
		>
			<a-form layout="vertical">
				<a-form-item label="用户">
					<a-input
						:value="roleTargetUser ? `${roleTargetUser.name}（${roleTargetUser.username}）` : ''"
						disabled
					/>
				</a-form-item>
				<a-form-item label="系统角色">
					<a-select
						v-model:value="selectedRoleIds"
						mode="multiple"
						:loading="rolesLoading"
						:options="roleOptions"
						placeholder="请选择系统角色"
					/>
				</a-form-item>
			</a-form>
		</a-modal>
	</div>
</template>

<script setup lang="ts">
import { computed, onMounted, reactive, ref } from 'vue'
import type { Rule } from 'ant-design-vue/es/form'
import {
	message,
	type FormInstance,
	type TableColumnsType,
	type TablePaginationConfig,
} from 'ant-design-vue'
import {
	DeleteOutlined,
	EditOutlined,
	PlusOutlined,
	ReloadOutlined,
	TeamOutlined,
} from '@ant-design/icons-vue'
import {
	assignRolesToUser,
	createUser,
	deleteUser,
	getRoleList,
	getUser,
	getUserPage,
	updateUser,
	type RoleItem,
	type UserItem,
	type UserPayload,
} from '@/api/user'

interface UserFormState {
	username: string
	name: string
	age: number
	password: string
}

const loading = ref(false)
const submitting = ref(false)
const rolesLoading = ref(false)
const roleSubmitting = ref(false)
const modalOpen = ref(false)
const roleModalOpen = ref(false)
const keyword = ref('')
const users = ref<UserItem[]>([])
const roles = ref<RoleItem[]>([])
const total = ref(0)
const pageNum = ref(1)
const pageSize = ref(10)
const editingUser = ref<UserItem | null>(null)
const roleTargetUser = ref<UserItem | null>(null)
const selectedRoleIds = ref<number[]>([])
const formRef = ref<FormInstance>()

const form = reactive<UserFormState>({
	username: '',
	name: '',
	age: 18,
	password: '',
})

const rules: Record<string, Rule[]> = {
	username: [{ required: true, message: '请输入用户名', trigger: 'blur' }],
	name: [{ required: true, message: '请输入姓名', trigger: 'blur' }],
	age: [{ required: true, message: '请输入年龄', trigger: 'change' }],
	password: [
		{
			validator: async () => {
				if (!editingUser.value && !form.password.trim()) {
					return Promise.reject('请输入密码')
				}
				return Promise.resolve()
			},
			trigger: 'blur',
		},
	],
}

const columns: TableColumnsType<UserItem> = [
	{ title: 'ID', dataIndex: 'id', width: 90 },
	{ title: '用户名', key: 'username', dataIndex: 'username', width: 180 },
	{ title: '姓名', dataIndex: 'name', width: 160 },
	{ title: '年龄', dataIndex: 'age', width: 90 },
	{ title: '系统角色', key: 'roles', width: 260 },
	{ title: '操作', key: 'actions', width: 250, fixed: 'right' as const },
]

const pagination = computed<TablePaginationConfig>(() => ({
	current: pageNum.value,
	pageSize: pageSize.value,
	total: total.value,
	showSizeChanger: true,
	showTotal: (value) => `共 ${value} 条`,
}))

const roleOptions = computed(() =>
	roles.value.map((role) => ({
		label: `${role.roleName}（${role.roleCode}）`,
		value: role.id,
		disabled: role.status === 0,
	})),
)

const filteredUsers = computed(() => {
	const value = keyword.value.trim().toLowerCase()
	if (!value) return users.value

	return users.value.filter((item) => {
		return [item.username, item.name].some((field) => field?.toLowerCase().includes(value))
	})
})

function getUserRoleIds(record: UserItem | Record<string, unknown>): number[] {
	const user = record as UserItem
	if (user.roleIds?.length) return user.roleIds

	return user.roles?.map((role) => role.id) || []
}

function getRoleTags(record: UserItem | Record<string, unknown>) {
	const user = record as UserItem
	const roleIds = getUserRoleIds(user)
	const userRoles = user.roles || []
	const roleMap = new Map(roles.value.map((role) => [role.id, role]))

	return roleIds
		.map((id) => roleMap.get(id) || userRoles.find((role) => role.id === id))
		.filter((role): role is RoleItem => Boolean(role))
}

function resetForm() {
	form.username = ''
	form.name = ''
	form.age = 18
	form.password = ''
}

function toPayload(): UserPayload {
	const payload: UserPayload = {
		username: form.username.trim(),
		name: form.name.trim(),
		age: form.age,
	}

	if (form.password.trim()) {
		payload.password = form.password.trim()
	}

	return payload
}

async function loadRoles() {
	rolesLoading.value = true

	try {
		roles.value = await getRoleList()
	} catch (error) {
		console.log(error)
		message.error('角色列表加载失败')
	} finally {
		rolesLoading.value = false
	}
}

async function loadUsers() {
	loading.value = true

	try {
		const data = await getUserPage({
			pageNum: pageNum.value,
			pageSize: pageSize.value,
		})
		users.value = data.list || []
		total.value = data.total || 0
		pageNum.value = data.pageNum || pageNum.value
		pageSize.value = data.pageSize || pageSize.value
	} catch (error) {
		console.log(error)
		message.error('用户列表加载失败')
	} finally {
		loading.value = false
	}
}

function openCreateModal() {
	editingUser.value = null
	resetForm()
	modalOpen.value = true
}

function openEditModal(record: UserItem | Record<string, unknown>) {
	const user = record as UserItem
	editingUser.value = user
	form.username = user.username
	form.name = user.name
	form.age = user.age
	form.password = ''
	modalOpen.value = true
}

function closeModal() {
	modalOpen.value = false
	formRef.value?.clearValidate()
}

async function handleSubmit() {
	await formRef.value?.validate()
	submitting.value = true

	try {
		const payload = toPayload()
		if (editingUser.value) {
			await updateUser(editingUser.value.id, payload)
			message.success('用户已更新')
		} else {
			await createUser(payload)
			message.success('用户已创建')
		}
		closeModal()
		await loadUsers()
	} catch (error) {
		console.log(error)
		message.error(editingUser.value ? '用户更新失败' : '用户创建失败')
	} finally {
		submitting.value = false
	}
}

async function handleDelete(record: UserItem | Record<string, unknown>) {
	const user = record as UserItem

	try {
		await deleteUser(user.id)
		message.success('用户已删除')
		await loadUsers()
	} catch (error) {
		console.log(error)
		message.error('用户删除失败')
	}
}

async function openRoleModal(record: UserItem | Record<string, unknown>) {
	const user = record as UserItem
	roleTargetUser.value = user
	selectedRoleIds.value = getUserRoleIds(user)
	roleModalOpen.value = true

	try {
		const [detail] = await Promise.all([
			getUser(user.id).catch(() => user),
			roles.value.length ? Promise.resolve() : loadRoles(),
		])
		roleTargetUser.value = {
			...user,
			...detail,
		}
		selectedRoleIds.value = getUserRoleIds(roleTargetUser.value)
	} catch (error) {
		console.log(error)
	}
}

function closeRoleModal() {
	roleModalOpen.value = false
	roleTargetUser.value = null
	selectedRoleIds.value = []
}

async function handleRoleSubmit() {
	if (!roleTargetUser.value) return

	roleSubmitting.value = true

	try {
		await assignRolesToUser(roleTargetUser.value.id, {
			roleIds: selectedRoleIds.value,
		})
		message.success('系统角色已配置')
		closeRoleModal()
		await loadUsers()
	} catch (error) {
		console.log(error)
		message.error('系统角色配置失败')
	} finally {
		roleSubmitting.value = false
	}
}

function handleTableChange(nextPagination: TablePaginationConfig) {
	pageNum.value = nextPagination.current || 1
	pageSize.value = nextPagination.pageSize || 10
	loadUsers()
}

onMounted(async () => {
	await Promise.all([loadUsers(), loadRoles()])
})
</script>

<style scoped lang="less">
.user-admin {
	display: grid;
	gap: 14px;
	min-width: 0;
}

.user-toolbar {
	display: flex;
	align-items: center;
	justify-content: space-between;
	gap: 12px;
}

.search {
	width: min(320px, 100%);
}

.muted {
	color: #8090a5;
}

.form-grid {
	display: grid;
	grid-template-columns: repeat(2, minmax(0, 1fr));
	gap: 0 16px;
}

.full {
	width: 100%;
}

@media (max-width: 900px) {
	.user-toolbar {
		align-items: stretch;
		flex-direction: column;
	}

	.form-grid {
		grid-template-columns: 1fr;
	}
}
</style>
