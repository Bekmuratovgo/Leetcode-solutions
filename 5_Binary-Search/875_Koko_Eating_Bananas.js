

// Approach: Binary Search;

// 1. Set left = 1 because the minimum speed can be 1 banana per hour, and 
// right = max(...piles) because the maximum speed can be the size of the largest pile.
// 2. Check if Koko can finish eating all bananas in h hours at the current speed mid = (left + right) / 2.
// 3. If Koko can finish, we can try a smaller speed, so we set right = mid.
// 4. If Koko cannot finish, we need to increase the speed, so we set left = mid + 1. 
// 5. When to decide to do mid+1 or mid-1 ? Ask question if answer 
// range inclidesmid or not.

// Time Complexity: O(n log m), where n is the length of piles and m is the max(piles);
// Space Complexity: O(1);



var minEatingSpeed = function(piles, h) {
    let left = 1;
    let right = 0;

    for (let i = 0; i < piles.length; i++) {
        right = Math.max(right, piles[i]);
    }

    while (left < right) {
        let mid = Math.floor( (left + right) / 2);
        let hours = 0;

        for (let i = 0; i < piles.length; i++) {
            let curr = piles[i];
            
            hours += Math.ceil(curr / mid);
        }

        if (hours <= h) {
            right = mid - 1;
        } else {
            left = mid;
        }
    }
    return left
};