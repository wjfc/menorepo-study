<template>
	<main class="login-page">
		<section class="login-panel">
			<div class="login-brand">
				<span class="brand-mark">V</span>
				<div>
					<p class="eyebrow">Vite Lab</p>
					<h1>&#27426;&#36814;&#30331;&#24405;</h1>
				</div>
			</div>

			<a-form :model="form" layout="vertical" class="login-form" @finish="handleSubmit">
				<a-form-item
					label="&#29992;&#25143;&#21517;"
					name="username"
					:rules="[{ required: true, message: '\u8bf7\u8f93\u5165\u7528\u6237\u540d' }]"
				>
					<a-input
						v-model:value="form.username"
						size="large"
						placeholder="&#35831;&#36755;&#20837;&#29992;&#25143;&#21517;"
					>
						<template #prefix>
							<UserOutlined />
						</template>
					</a-input>
				</a-form-item>

				<a-form-item
					label="&#23494;&#30721;"
					name="password"
					:rules="[{ required: true, message: '\u8bf7\u8f93\u5165\u5bc6\u7801' }]"
				>
					<a-input-password
						v-model:value="form.password"
						size="large"
						placeholder="&#35831;&#36755;&#20837;&#23494;&#30721;"
					>
						<template #prefix>
							<LockOutlined />
						</template>
					</a-input-password>
				</a-form-item>

				<a-button type="primary" html-type="submit" size="large" block :loading="loading">
					&#30331;&#24405;
				</a-button>
			</a-form>
		</section>
	</main>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { message } from 'ant-design-vue'
import { LockOutlined, UserOutlined } from '@ant-design/icons-vue'
import md5 from 'md5'
import { login } from '@/api/user'
import { useUserStore } from '@/stores/user'

const route = useRoute()
const router = useRouter()
const userStore = useUserStore()

const loading = ref(false)
const form = reactive({
	username: 'zhangsan',
	password: '',
})

function getRedirectPath() {
	const redirect = route.query.redirect

	return typeof redirect === 'string' && redirect ? redirect : '/home'
}

async function handleSubmit() {
	loading.value = true

	try {
		const result = await login({
			username: form.username,
			password: md5(form.password),
		})
		userStore.setToken(result.token)
		const user = result.user
		userStore.setUsername(user.username)
		userStore.setUserId(String(user.id))
		message.success('登录成功')
		await router.replace(getRedirectPath())
	} catch (error) {
		console.log(error)
		message.error(
			'\u767b\u5f55\u5931\u8d25\uff0c\u8bf7\u68c0\u67e5\u7528\u6237\u540d\u6216\u5bc6\u7801',
		)
	} finally {
		loading.value = false
	}
}
</script>

<style scoped lang="less">
.login-page {
	display: grid;
	place-items: center;
	min-height: 100vh;
	padding: 24px;
	background: linear-gradient(135deg, rgba(47, 191, 143, 0.16), rgba(24, 32, 47, 0.02)), #f5f7fb;
}

.login-panel {
	width: min(100%, 420px);
	padding: 28px;
	border: 1px solid #e4e9f2;
	border-radius: 8px;
	background: #ffffff;
	box-shadow: 0 18px 42px rgba(24, 32, 47, 0.1);
}

.login-brand {
	display: flex;
	align-items: center;
	gap: 14px;
	margin-bottom: 28px;

	h1,
	p {
		margin: 0;
	}

	h1 {
		margin-top: 4px;
		font-size: 26px;
		font-weight: 760;
	}
}

.brand-mark {
	display: grid;
	place-items: center;
	width: 42px;
	height: 42px;
	border-radius: 8px;
	background: #2fbf8f;
	color: #092317;
	font-weight: 800;
}

.login-form {
	:deep(.ant-form-item-label > label) {
		color: #44546a;
		font-weight: 600;
	}
}
</style>
