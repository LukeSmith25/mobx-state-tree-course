import { types, Instance } from "mobx-state-tree";

const data = {
    "name": "Chronicles of Narnia Box Set - CS Lewis",
    "price": 28.73,
    "image": "https://images-na.ssl-images-amazon.com/images/I/51%2BwCg5G5yL._AC_UL600_QL65_.jpg",
}

export const WishListItems = types.model({
    name: types.string,
    price: types.number,
    image: "",
})
.actions(self => ({
    changeName(name: string) {
        self.name = name;
    },
    changePrice(price: number) {
        self.price = price;
    }
}))


export const WishList = types
    .model({
        items: types.optional(types.array(WishListItems), [])
    })
    .actions(self => ({
        add(item: Instance<typeof WishListItems>) {
            self.items.push(item);
        }
    }))