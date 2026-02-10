function lengthOfLongestSubstring(s: string): number {
    if (s.length === 0) {
        return 0
    }
    let i = 0
    let n = 1
    while (i < s.length) {
        let l = 1
        let m = new Map<string, number>()
        m.set(s.charAt(i), 1)

        let j = i + 1
        if (j === s.length) {
            return n
        }
        while (j <= s.length) {
            if (m.has(s.charAt(j))) {
                i++
                break
            } else {
                m.set(s.charAt(j), 1)
                j++
                l++

                if (l > n) {
                    n = l
                }
            }
            if (j === s.length) {
                return n
            }
        }
    }
    return n
}

// 官方解析
function lengthOfLongestSubstring_(s: string): number {
    const set = new Set<string>()

    let rk = -1,
        res = 0
    for (let i = 0; i < s.length; i++) {
        if (i != 0) {
            set.delete(s.charAt(i - 1))
        }
        while (rk + 1 < s.length && !set.has(s.charAt(rk + 1))) {
            set.add(s.charAt(rk + 1))
            ++rk
        }
        res = Math.max(res, rk - i + 1)
    }
    return res
}

/*
// 评论区通解
// 外层循环扩展右边界，内层循环扩展左边界
for (int l = 0, r = 0 ; r < n ; r++) {
    // 当前考虑的元素，区间 [left,right] 不符合题意
    while (l <= r && check()) {
        // 扩展左边界
    }
    // 区间[left,right]符合题意，统计相关信息
}
*/
function lengthOfLongestSubstring__(s: string): number {
    const set = new Set<string>()
    let res = 0

    // 左指针，右指针，每次增加右指针
    for (let l = 0, r = 0; r < s.length; r++) {
        // 判断条件
        while (set.has(s.charAt(r))) {
            set.delete(s.charAt(l))
            l++
        }
        set.add(s.charAt(r))
        res = Math.max(res, r - l + 1)
    }
    return res
}

const s = 'dvdf'
console.log(lengthOfLongestSubstring(s))
console.log(lengthOfLongestSubstring_(s))
console.log(lengthOfLongestSubstring__(s))
