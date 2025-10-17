import toast from "react-hot-toast";

const getFavourite = () => {
    const all = localStorage.getItem('favourites');
    if(all) {
        const All = JSON.parse(all);
        return All;
    } else {
        return [];
    }

}
const addToFavourite = x => {
    console.log(x);
    const favourite = getFavourite();
    const isExist = favourite.find(item => item.id == x.id)
    if(isExist) return toast.error('The coffee already exists!');

    favourite.push(x);
    localStorage.setItem('favourites', JSON.stringify(favourite))
    toast.success('Successfully created');

}

const remove = id => {
    const favourite = getFavourite();
    const remain = favourite.filter(item => item.id != id)
    localStorage.setItem('favourites', JSON.stringify(remain))
    toast.error('Remove Successfully');

}

export {addToFavourite, getFavourite, remove}