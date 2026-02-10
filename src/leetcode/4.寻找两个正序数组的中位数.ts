function findMedianSortedArrays(nums1: number[], nums2: number[]): number {
    let l1 = nums1.length
    let l2 = nums2.length

    if (l1 === 0 && l2 === 0) {
        return 0
    }
    const res = []
    let i = 0
    let j = 0
    while (i < l1 || j < l2) {
        if (j === l2) {
            res.push(nums1[i])
            i++
        } else if (i === l1) {
            res.push(nums2[j])
            j++
        } else {
            if (nums1[i]! < nums2[j]!) {
                res.push(nums1[i])
                i++
            } else if (nums1[i]! > nums2[j]!) {
                res.push(nums2[j])
                j++
            } else {
                res.push(nums1[i])
                res.push(nums2[j])
                i++
                j++
            }
        }
    }

    if ((l1 + l2) % 2 === 0) {
        const mid = Math.floor((l1 + l2) / 2)
        return (res[mid - 1]! + res[mid]!) / 2
    } else {
        const mid = Math.floor((l1 + l2) / 2)
        return res[mid]!
    }
}

function findMedianSortedArrays_(nums1: number[], nums2: number[]): number {
    let l1 = nums1.length
    let l2 = nums2.length
    if (l1 === 0 && l2 === 0) {
        return 0
    }

    const mid = Math.floor((l1 + l2) / 2)
    const res = []
    let i = 0
    let j = 0
    while (i + j <= mid) {
        if (j === l2) {
            res.push(nums1[i])
            i++
        } else if (i === l1) {
            res.push(nums2[j])
            j++
        } else {
            if (nums1[i]! < nums2[j]!) {
                res.push(nums1[i])
                i++
            } else if (nums1[i]! > nums2[j]!) {
                res.push(nums2[j])
                j++
            } else {
                if (i + j + 2 > mid) {
                    res.push(nums1[i])
                    i++
                } else {
                    res.push(nums1[i])
                    res.push(nums2[j])
                    i++
                    j++
                }
            }
        }
    }

    const l = res.length
    if ((l1 + l2) % 2 === 0 && l >= 2) {
        return (res[l - 2]! + res[l - 1]!) / 2
    } else {
        return res[l - 1]!
    }
}

// console.log(findMedianSortedArrays([1, 2, 3, 4, 5], [6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17]))
// console.log(findMedianSortedArrays([2, 2, 4, 4], [2, 2, 2, 4, 4]))
// console.log(findMedianSortedArrays([1, 2], [3, 4]))
// console.log(findMedianSortedArrays([1], [4]))
console.log(findMedianSortedArrays([2, 2, 4, 4], [2, 2, 4, 4]))

// console.log(findMedianSortedArrays_([1, 2, 3, 4, 5], [6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17]))
// console.log(findMedianSortedArrays_([2, 2, 4, 4], [2, 2, 2, 4, 4]))
// console.log(findMedianSortedArrays_([1, 2], [3, 4]))
// console.log(findMedianSortedArrays_([1], [4]))
console.log(findMedianSortedArrays_([2, 2, 4, 4], [2, 2, 4, 4]))
