'use strict';

const { ApickError, request, pollUntilDone } = require('./client.cjs');

const OPS = {
	requestTaxPaymentHistory: { path: "/rest/req_tax_payment_history", method: "POST" },
	getTaxPaymentHistory: { path: "/rest/get_tax_payment_history", method: "POST" },
};

/** 납세·납부 이력 조회 요청 */
function requestTaxPaymentHistory(input, options) {
	return request(OPS.requestTaxPaymentHistory, input, options);
}

/** 납세·납부 이력 결과 조회 */
function getTaxPaymentHistory(input, options) {
	return request(OPS.getTaxPaymentHistory, input, options);
}

/** 접수한 작업이 끝날 때까지 기다린 뒤 결과를 돌려줍니다. */
function waitForTaxPaymentHistory(id, options) {
	const opts = options || {};
	return pollUntilDone(function () {
		return getTaxPaymentHistory({ transactionId: id }, opts);
	}, opts);
}

function createClient(defaults) {
	const base = defaults || {};
	function bind(fn) { return function (input, options) { return fn(input, Object.assign({}, base, options)); }; }
	return {
		requestTaxPaymentHistory: bind(requestTaxPaymentHistory),
		getTaxPaymentHistory: bind(getTaxPaymentHistory),
		waitForTaxPaymentHistory: function (id, options) { return waitForTaxPaymentHistory(id, Object.assign({}, base, options)); },
	};
}

module.exports = requestTaxPaymentHistory;
module.exports.default = requestTaxPaymentHistory;
Object.assign(module.exports, { requestTaxPaymentHistory, getTaxPaymentHistory, waitForTaxPaymentHistory, createClient, ApickError });
