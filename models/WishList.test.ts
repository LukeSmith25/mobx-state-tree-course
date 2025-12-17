import { WishListItems, WishList } from "./WishList";

it("can create a instance of a model", () => {
    const item = WishListItems.create({
        name : "Chronicles of Narnia Box Set - CS Lewis",
        price : 28.73,
        image : "https://images-na.ssl-images-amazon.com/images/I/51%2BwCg5G5yL._AC_UL600_QL65_.jpg",
    });
    expect(item).toBeDefined();

    expect(item.name).toBe("Chronicles of Narnia Box Set - CS Lewis");
    expect(item.price).toBe(28.73);
    expect(item.image).toBe("https://images-na.ssl-images-amazon.com/images/I/51%2BwCg5G5yL._AC_UL600_QL65_.jpg");

    item.changeName("Narnia");
    expect(item.name).toBe("Narnia");
});

it("can create a wishlist", () => {
    const list = WishList.create({
        items: [
            {
                name: "Chronicles of Narnia Box Set - CS Lewis",
                price: 28.73,
                image: "https://images-na.ssl-images-amazon.com/images/I/51%2BwCg5G5yL._AC_UL600_QL65_.jpg",
            }
        ]
    });
    expect(list).toBeDefined();
    expect(list.items).toBeDefined();
    expect(list.items.length).toBe(1);
});

it("can add new items", () => {
    const list = WishList.create()
    list.add(WishListItems.create({
        name: "Chesterton",
        price: 10,
        image: "https://images-na.ssl-images-amazon.com/images/I/51%2BwCg5G5yL._AC_UL600_QL65_.jpg",
    }))

    expect(list.items).toBeDefined();
    expect(list.items.length).toBe(1);
    expect(list.items[0].name).toBe("Chesterton");
    list.items[0].changeName("Book of G.K. Chesterton");
    expect(list.items[0].name).toBe("Book of G.K. Chesterton");
});