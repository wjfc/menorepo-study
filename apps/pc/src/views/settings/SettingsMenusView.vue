<template>
	<div class="menu-admin">
		<div class="menu-toolbar">
			<a-input-search
				v-model:value="keyword"
				allow-clear
				class="search"
				placeholder="搜索标题、路由、权限标识"
			/>
			<a-space wrap>
				<a-button @click="loadMenus">
					<template #icon>
						<ReloadOutlined />
					</template>
					刷新
				</a-button>
				<a-button type="primary" @click="openCreateModal()">
					<template #icon>
						<PlusOutlined />
					</template>
					新增菜单
				</a-button>
			</a-space>
		</div>

		<a-table
			row-key="id"
			:columns="columns"
			:data-source="filteredMenus"
			:loading="loading"
			:pagination="false"
			size="middle"
		>
			<template #bodyCell="{ column, record }">
				<template v-if="column.key === 'path'">
					<a-typography-text code>{{ record.path }}</a-typography-text>
				</template>

				<template v-if="column.key === 'permission'">
					<a-tag v-if="record.permission" color="blue">{{ record.permission }}</a-tag>
					<span v-else class="muted">未配置</span>
				</template>

				<template v-if="column.key === 'hidden'">
					<a-tag :color="record.hidden ? 'default' : 'green'">
						{{ record.hidden ? '隐藏' : '显示' }}
					</a-tag>
				</template>

				<template v-if="column.key === 'actions'">
					<a-space wrap>
						<a-button type="link" size="small" @click="openCreateModal(record)">
							<template #icon>
								<PlusOutlined />
							</template>
							新增子级
						</a-button>
						<a-button type="link" size="small" @click="openEditModal(record)">
							<template #icon>
								<EditOutlined />
							</template>
							编辑
						</a-button>
						<a-popconfirm
							title="确认删除这个菜单？"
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
			:title="editingMenu ? '编辑菜单' : '新增菜单'"
			:confirm-loading="submitting"
			width="680px"
			destroy-on-close
			@ok="handleSubmit"
			@cancel="closeModal"
		>
			<a-form ref="formRef" :model="form" :rules="rules" layout="vertical">
				<div class="form-grid">
					<a-form-item label="上级菜单" name="parentId">
						<a-tree-select
							v-model:value="form.parentId"
							:tree-data="parentTreeData"
							tree-default-expand-all
							placeholder="请选择上级菜单"
						/>
					</a-form-item>
					<a-form-item label="排序" name="sort">
						<a-input-number v-model:value="form.sort" :min="0" :precision="0" class="full" />
					</a-form-item>
					<a-form-item label="菜单标题" name="title">
						<a-input v-model:value="form.title" placeholder="例如：菜单管理" />
					</a-form-item>
					<a-form-item label="路由名称" name="name">
						<a-input v-model:value="form.name" placeholder="例如：SettingsMenus" />
					</a-form-item>
					<a-form-item label="路由路径" name="path">
						<a-input v-model:value="form.path" placeholder="例如：/settings/menus" />
					</a-form-item>
					<a-form-item label="图标" name="icon">
						<a-select v-model:value="form.icon" allow-clear placeholder="请选择图标">
							<a-select-option v-for="icon in iconOptions" :key="icon" :value="icon">
								{{ icon }}
							</a-select-option>
						</a-select>
					</a-form-item>
					<a-form-item label="权限标识" name="permission" class="wide">
						<a-input v-model:value="form.permission" placeholder="例如：settings:menus:view" />
					</a-form-item>
					<a-form-item label="隐藏菜单" name="hidden">
						<a-switch v-model:checked="form.hidden" />
					</a-form-item>
				</div>
			</a-form>
		</a-modal>
	</div>
</template>

<script setup lang="ts">
import { computed, onMounted, reactive, ref } from 'vue'
import type { Rule } from 'ant-design-vue/es/form'
import { message, type FormInstance, type TableColumnsType } from 'ant-design-vue'
import { DeleteOutlined, EditOutlined, PlusOutlined, ReloadOutlined } from '@ant-design/icons-vue'
import {
	createMenu,
	deleteMenu,
	getMenuList,
	updateMenu,
	type MenuItem,
	type MenuPayload,
} from '@/api/menu'
import { getUserPermissionData } from '@/api/user'
import { useUserStore } from '@/stores/user'

interface MenuFormState {
	parentId: number
	path: string
	name: string
	title: string
	icon?: string
	permission?: string
	sort: number
	hidden: boolean
}

interface TreeSelectNode {
	title: string
	value: number
	disabled?: boolean
	children?: TreeSelectNode[]
}

const userStore = useUserStore()
const loading = ref(false)
const submitting = ref(false)
const modalOpen = ref(false)
const keyword = ref('')
const menus = ref<MenuItem[]>([])
const editingMenu = ref<MenuItem | null>(null)
const formRef = ref<FormInstance>()

const form = reactive<MenuFormState>({
	parentId: 0,
	path: '',
	name: '',
	title: '',
	icon: undefined,
	permission: '',
	sort: 0,
	hidden: false,
})

const rules: Record<string, Rule[]> = {
	path: [{ required: true, message: '请输入路由路径', trigger: 'blur' }],
	name: [{ required: true, message: '请输入路由名称', trigger: 'blur' }],
	title: [{ required: true, message: '请输入菜单标题', trigger: 'blur' }],
}

const columns: TableColumnsType<MenuItem> = [
	{ title: '菜单标题', dataIndex: 'title', width: 180 },
	{ title: '路由路径', key: 'path', dataIndex: 'path', width: 190 },
	{ title: '路由名称', dataIndex: 'name', width: 150 },
	{ title: '权限标识', key: 'permission', dataIndex: 'permission' },
	{ title: '排序', dataIndex: 'sort', width: 80 },
	{ title: '状态', key: 'hidden', dataIndex: 'hidden', width: 90 },
	{ title: '操作', key: 'actions', width: 230, fixed: 'right' as const },
]

const iconOptions = [
	'HomeOutlined',
	'BarChartOutlined',
	'AppstoreOutlined',
	'FileTextOutlined',
	'SettingOutlined',
	'MenuOutlined',
	'UserOutlined',
	'TeamOutlined',
	'DatabaseOutlined',
	'ProfileOutlined',
]

function normalizeMenu(menu: MenuItem): MenuItem {
	return {
		...menu,
		icon: menu.icon || undefined,
		permission: menu.permission || '',
		hidden: Number(menu.hidden),
		children: menu.children?.map(normalizeMenu) || [],
	}
}

function hasDescendant(menu: MenuItem, id: number): boolean {
	return (menu.children || []).some((child) => child.id === id || hasDescendant(child, id))
}

function buildParentTreeData(items: MenuItem[]): TreeSelectNode[] {
	const currentId = editingMenu.value?.id

	return [
		{
			title: '根菜单',
			value: 0,
		},
		...items.map((item) => ({
			title: item.title,
			value: item.id,
			disabled: currentId === item.id || (currentId ? hasDescendant(item, currentId) : false),
			children: item.children?.length ? buildParentTreeData(item.children).slice(1) : undefined,
		})),
	]
}

function filterMenus(items: MenuItem[], value: string): MenuItem[] {
	if (!value) return items

	const result: Array<MenuItem | null> = items.map((item): MenuItem | null => {
		const children = filterMenus(item.children || [], value)
		const fields = [item.title, item.name, item.path, item.permission || '', item.icon || '']
		const matched = fields.some((field) => field.toLowerCase().includes(value))

		if (matched || children.length) {
			return {
				...item,
				children,
			}
		}

		return null
	})
	return result.filter((item): item is MenuItem => item !== null)
}

const parentTreeData = computed(() => buildParentTreeData(menus.value))
const filteredMenus = computed(() => filterMenus(menus.value, keyword.value.trim().toLowerCase()))

function resetForm(parentId = 0) {
	form.parentId = parentId
	form.path = ''
	form.name = ''
	form.title = ''
	form.icon = undefined
	form.permission = ''
	form.sort = 0
	form.hidden = false
}

async function refreshUserMenus() {
	if (!userStore.userId) return

	const userMenus = await getUserPermissionData(userStore.userId)
	userStore.setMenus(userMenus)
}

async function loadMenus() {
	loading.value = true

	try {
		const data = await getMenuList()
		menus.value = data.map(normalizeMenu)
	} catch (error) {
		console.log(error)
		message.error('菜单列表加载失败')
	} finally {
		loading.value = false
	}
}

function openCreateModal(parent?: MenuItem | Record<string, unknown>) {
	const menu = parent as MenuItem | undefined
	editingMenu.value = null
	resetForm(menu?.id || 0)
	modalOpen.value = true
}

function openEditModal(record: MenuItem | Record<string, unknown>) {
	const menu = record as MenuItem
	editingMenu.value = menu
	form.parentId = menu.parentId
	form.path = menu.path
	form.name = menu.name
	form.title = menu.title
	form.icon = menu.icon || undefined
	form.permission = menu.permission || ''
	form.sort = menu.sort
	form.hidden = Boolean(menu.hidden)
	modalOpen.value = true
}

function closeModal() {
	modalOpen.value = false
	formRef.value?.clearValidate()
}

function toPayload(): MenuPayload {
	return {
		parentId: form.parentId,
		path: form.path.trim(),
		name: form.name.trim(),
		title: form.title.trim(),
		icon: form.icon || undefined,
		permission: form.permission?.trim() || undefined,
		sort: form.sort,
		hidden: form.hidden ? 1 : 0,
	}
}

async function handleSubmit() {
	await formRef.value?.validate()
	submitting.value = true

	try {
		const payload = toPayload()
		if (editingMenu.value) {
			await updateMenu(editingMenu.value.id, payload)
			message.success('菜单已更新')
		} else {
			await createMenu(payload)
			message.success('菜单已创建')
		}
		closeModal()
		await loadMenus()
		await refreshUserMenus()
	} catch (error) {
		console.log(error)
		message.error(editingMenu.value ? '菜单更新失败' : '菜单创建失败')
	} finally {
		submitting.value = false
	}
}

async function handleDelete(record: MenuItem | Record<string, unknown>) {
	const menu = record as MenuItem
	if (menu.children?.length) {
		message.warning('请先删除子菜单')
		return
	}

	try {
		await deleteMenu(menu.id)
		message.success('菜单已删除')
		await loadMenus()
		await refreshUserMenus()
	} catch (error) {
		console.log(error)
		message.error('菜单删除失败')
	}
}

onMounted(loadMenus)
</script>

<style scoped lang="less">
.menu-admin {
	display: grid;
	gap: 14px;
	min-width: 0;
}

.menu-toolbar {
	display: flex;
	align-items: center;
	justify-content: space-between;
	gap: 12px;
}

.search {
	width: min(360px, 100%);
}

.muted {
	color: #8090a5;
}

.form-grid {
	display: grid;
	grid-template-columns: repeat(2, minmax(0, 1fr));
	gap: 0 16px;
}

.wide {
	grid-column: 1 / -1;
}

.full {
	width: 100%;
}

@media (max-width: 900px) {
	.menu-toolbar {
		align-items: stretch;
		flex-direction: column;
	}

	.form-grid {
		grid-template-columns: 1fr;
	}
}
</style>
