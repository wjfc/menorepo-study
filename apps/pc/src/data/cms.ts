export type CmsStatus = 'draft' | 'review' | 'scheduled' | 'published'

export interface CmsArticle {
	id: string
	title: string
	channel: string
	author: string
	status: CmsStatus
	views: number
	publishAt: string
	updatedAt: string
	tags: string[]
}

export interface CmsCategory {
	id: string
	name: string
	owner: string
	articles: number
	pending: number
	growth: string
	description: string
}

export interface CmsAsset {
	id: string
	name: string
	type: 'image' | 'video' | 'document'
	size: string
	owner: string
	usedBy: number
	updatedAt: string
	tags: string[]
}

export const cmsArticles: CmsArticle[] = [
	{
		id: 'CMS-1001',
		title: '618 大促复盘：内容触点如何提升新客转化',
		channel: '营销专题',
		author: '林夏',
		status: 'published',
		views: 48320,
		publishAt: '2026-06-18 09:30',
		updatedAt: '2026-06-21 14:12',
		tags: ['活动复盘', '增长'],
	},
	{
		id: 'CMS-1002',
		title: '会员等级权益页改版说明',
		channel: '会员运营',
		author: '周屿',
		status: 'review',
		views: 12860,
		publishAt: '2026-06-28 10:00',
		updatedAt: '2026-06-24 17:42',
		tags: ['会员', '权益'],
	},
	{
		id: 'CMS-1003',
		title: '夏季新品搭配指南',
		channel: '商品导购',
		author: '陈澈',
		status: 'scheduled',
		views: 23640,
		publishAt: '2026-06-27 08:00',
		updatedAt: '2026-06-25 11:08',
		tags: ['新品', '内容电商'],
	},
	{
		id: 'CMS-1004',
		title: '客服知识库：退换货高频问题',
		channel: '服务公告',
		author: '许宁',
		status: 'published',
		views: 34210,
		publishAt: '2026-06-12 15:20',
		updatedAt: '2026-06-20 09:16',
		tags: ['服务', '知识库'],
	},
	{
		id: 'CMS-1005',
		title: '区域门店直播排期模板',
		channel: '直播运营',
		author: '韩序',
		status: 'draft',
		views: 6920,
		publishAt: '2026-07-01 19:30',
		updatedAt: '2026-06-25 16:25',
		tags: ['直播', '门店'],
	},
	{
		id: 'CMS-1006',
		title: '品牌故事页 SEO 优化清单',
		channel: '品牌内容',
		author: '赵棠',
		status: 'review',
		views: 9540,
		publishAt: '2026-06-30 13:00',
		updatedAt: '2026-06-24 10:35',
		tags: ['SEO', '品牌'],
	},
]

export const cmsCategories: CmsCategory[] = [
	{
		id: 'CAT-01',
		name: '营销专题',
		owner: '林夏',
		articles: 42,
		pending: 3,
		growth: '+18%',
		description: '承载活动复盘、促销玩法和站内转化内容。',
	},
	{
		id: 'CAT-02',
		name: '商品导购',
		owner: '陈澈',
		articles: 68,
		pending: 5,
		growth: '+12%',
		description: '围绕新品、搭配、榜单和品类教育沉淀导购内容。',
	},
	{
		id: 'CAT-03',
		name: '会员运营',
		owner: '周屿',
		articles: 31,
		pending: 2,
		growth: '+9%',
		description: '管理会员权益、积分任务、留存策略和权益说明页。',
	},
	{
		id: 'CAT-04',
		name: '服务公告',
		owner: '许宁',
		articles: 24,
		pending: 1,
		growth: '+4%',
		description: '维护客服知识库、履约通知和平台规则内容。',
	},
]

export const cmsAssets: CmsAsset[] = [
	{
		id: 'AST-2048',
		name: '618 主视觉 banner',
		type: 'image',
		size: '2.4 MB',
		owner: '林夏',
		usedBy: 8,
		updatedAt: '2026-06-20 18:30',
		tags: ['banner', 'campaign'],
	},
	{
		id: 'AST-2051',
		name: '新品短视频开场',
		type: 'video',
		size: '18.6 MB',
		owner: '韩序',
		usedBy: 3,
		updatedAt: '2026-06-22 12:08',
		tags: ['video', 'launch'],
	},
	{
		id: 'AST-2057',
		name: '权益说明插画组',
		type: 'image',
		size: '5.1 MB',
		owner: '周屿',
		usedBy: 11,
		updatedAt: '2026-06-24 09:44',
		tags: ['member', 'illustration'],
	},
	{
		id: 'AST-2060',
		name: '退换货流程 PDF',
		type: 'document',
		size: '780 KB',
		owner: '许宁',
		usedBy: 5,
		updatedAt: '2026-06-19 16:16',
		tags: ['service', 'policy'],
	},
]

export const cmsOverview = {
	articles: cmsArticles.length,
	published: cmsArticles.filter((item) => item.status === 'published').length,
	pending: cmsArticles.filter((item) => item.status === 'review').length,
	assets: cmsAssets.length,
}
