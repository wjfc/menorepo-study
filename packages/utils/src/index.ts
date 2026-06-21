import dayjs from 'dayjs'

export function formatToday(formatString: string) {
	return dayjs().format(formatString)
}
