var containsDuplicate = function(nums) {
    const mySet = new Set();

    for (const value of nums) {
        if (mySet.has(value)) {
            return true;
        }

        mySet.add(value);
    }

    return false;
};
