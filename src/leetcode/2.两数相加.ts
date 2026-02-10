class ListNode {
    val: number
    next: ListNode | null
    constructor(val?: number, next?: ListNode | null) {
        this.val = val === undefined ? 0 : val
        this.next = next === undefined ? null : next
    }

    toString() {
        let n = this.next
        let s = this.val + ''
        while (n !== null) {
            s += n.val + ''
            n = n.next
        }
        return s
    }
}

function addTwoNumbers(l1: ListNode | null, l2: ListNode | null): ListNode | null {
    let carry = 0
    let result = new ListNode(0)
    let current = result
    while (l1 || l2 || carry) {
        let sum = l1?.val! || 0
        sum += l2?.val! || 0
        sum += carry

        carry = sum - 10 >= 0 ? 1 : 0

        current.next = new ListNode(sum % 10)
        current = current.next

        l1 = l1?.next || null
        l2 = l2?.next || null
    }
    return result.next
}

const l1 = new ListNode(9, new ListNode(9, new ListNode(9, new ListNode(9, new ListNode(9, new ListNode(9, new ListNode(9)))))))
const l2 = new ListNode(9, new ListNode(9, new ListNode(9, new ListNode(9))))

console.log(l1.toString())
console.log(l2.toString())
console.log(addTwoNumbers(l1, l2)?.toString())
