// 理发店会员系统公共前端函数。

function createRequestId() {
    if (window.crypto && typeof window.crypto.randomUUID === "function") {
        return window.crypto.randomUUID()
    }
    return "web-" + Date.now().toString(36) + "-" +
        Math.random().toString(36).slice(2) + "-" +
        Math.random().toString(36).slice(2)
}

function isAsciiDigits(value) {
    return /^[0-9]+$/.test(value)
}

function isValidMemberId(value) {
    return isAsciiDigits(value) && Number.isSafeInteger(Number(value))
}

function formatFen(fen) {
    return (fen / 100).toFixed(2)
}

function formatSignedFen(fen) {
    const text = formatFen(fen)
    return fen > 0 ? "+" + text : text
}

function parseFen(value) {
    const text = value.trim()
    if (!/^(0|[1-9]\d*)(\.\d{1,2})?$/.test(text)) {
        return null
    }
    const parts = text.split(".")
    const fen = Number(parts[0]) * 100 + Number(((parts[1] || "") + "00").slice(0, 2))
    if (!Number.isSafeInteger(fen) || fen <= 0) {
        return null
    }
    return fen
}

function errorText(body) {
    if (body && typeof body.detail === "string") {
        return body.detail
    }
    return "操作失败，请稍后重试"
}

// 统一处理登录失效和 JSON，业务页面只判断状态码和响应体。
function fetchJson(url, options) {
    return fetch(url, options).then(function (response) {
        if (response.status === 401) {
            window.location.href = "/index.html"
            return new Promise(function () {})
        }
        return response.json().then(function (body) {
            return { status: response.status, body: body }
        })
    })
}
