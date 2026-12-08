const twoSum = (nums, target) => {
    const map = new Map();
    let store;
    
    for(let i = 0; i < nums.length; i++){
        store = target - nums[i];

        if(map.has(store)){
            return [ map.get(store), i ]
        }
        
        map.set(nums[i], i);
    }
}

twoSum(9, [2, 7, 11, 15])
