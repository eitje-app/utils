import _ from 'lodash'
import utils from './index'

export function money(int, options) {
	int = Number(int)
	return int.toLocaleString('nl-NL', {currency: 'EUR', ...options, style: 'currency'})
}

export function zeroOrNaN(num) {
	return num === 0 || isNaN(num)
}

export const isOdd = num => num % 2 == 1
