export type Item = {
	id: number
	title: string
	content: string
}

export function getLargeList(count: number): Item[] {
	const list: Item[] = []
	for (let i = 0; i < count; i++) {
		list.push({
			id: i,
			title: `标题${i}`,
			content: '这是第 ${i} 条数据的内容，用于模拟虚拟滚动的长列表',
		})
	}
	return list
}
