let games = [
    { id: 1, name: "Final Fantasy 14", price: 49000, type: "Hành động", publisher: "Sony", stocks: 2300},
    { id: 2, name: "Spider-man", price: 100000, type: "Hành động", publisher: "Sony", stocks: 50000},
    { id: 3, name: "Pokemon", price: 69000, type: "Chiến thuật", publisher: "Nintendo", stocks: 40000},
    { id: 4, name: "Fate/Stay Night", price: 0, type: "Visual Novel", publisher: "Typemoon", stocks: 1000}
];

const create=() => {
    let id, name, price, type, publisher, stocks;
    while(true){
        id=prompt("Nhập id game:").trim().toUpperCase();
        if(games.find((game) => game.id===id)){
            alert("Mã game đã bị trùng. Xin hãy nhập lại!");
            return;
        } else {
            break;
        }
    }
    while(true){
        name=prompt("Nhập tên game:").trim();
        const found=games.filter((game) => game.name===name);
        if(found.length>0){
            alert("Game đã tồn tại trong cửa hàng!");
            return;
        }
        if(name===""){
            alert("Tên game ko hợp lệ!");
            return;
        } else {
            break;
        }
    }

    while(true){
        price=+(prompt("Nhập giá game:").trim());
        if(isNaN(price) || price<=0){
            alert("Giá game phải là số nguyên dương!");
            return;
        } else {
            break;
        }
    }

    while(true) {
        type=prompt("Nhập thể loại game:").trim();
        if(type===""){
            alert("Thể loại game ko hợp lệ!");
            return;
        } else {
            break;
        }
    }

    while(true) {
        publisher=prompt("Nhập tên nhà phát hành game:").trim();
        if(publisher===""){
            alert("Nhà phát hành game ko hợp lệ!");
            return;
        } else {
            break;
        }
    }

    while(true){
        stocks=+(prompt("Nhập số lượng:").trim());
        if(isNaN(stocks) || stocks<=0){
            alert("Số lượng phải là số nguyên dương!");
            return;
        } else {
            break;
        }
    }

    let newGame={
        id,
        name,
        price,
        type,
        publisher,
        stocks,
    }
    games.push(newGame);
    alert(`Đã thêm game ${name} vào cửa hàng!`);
};

const display=() => {
    let list=[]
    games.forEach((game) => {
        list.push(`ID: ${game.id} | Tên game: ${game.name} | Giá: ${game.price.toLocaleString("vi-VN")} VNĐ | Thể loại: ${game.type} | Nhà phát hành: ${game.publisher} | Số lượng: ${game.stocks} bản`);
    });
    alert(`Danh sách game hiện có:
${list.join("\n")}`);
};

const update=() => {
    let name=prompt("Nhập tên game cần xóa:").trim();
    const found=games.find((game) => game.name===name);
    if(found){
        let newPrice, newType, newPublisher, newStocks;
        while(true){
            newPrice=+(prompt("Nhập giá game:").trim());
            if(isNaN(newPrice) || newPrice<=0){
                alert("Giá game phải là số nguyên dương!");
                return;
            } else {
                found.price=newPrice;
                break;
            }
        }

        while(true) {
            newType=prompt("Nhập thể loại game:").trim();
            if(newType===""){
                alert("Thể loại game ko hợp lệ!");
                return;
            } else {
                found.type=newType;
                break;
            }
        }

        while(true) {
            newPublisher=prompt("Nhập tên nhà phát hành game:").trim();
            if(newPublisher===""){
                alert("Nhà phát hành game ko hợp lệ!");
                return;
            } else {
                found.publisher=newPublisher;
                break;
            }
        }

        while(true){
            newStocks=+(prompt("Nhập số lượng:").trim());
            if(isNaN(newStocks) || newStocks<=0){
                alert("Số lượng phải là số nguyên dương!");
                return;
            } else {
                found.stocks=newStocks;
                break;
            }
        }
        alert("Cập nhật thành công!");
    } else {
        alert("Game chưa tồn tại");
        return;
    }
};

const deleteGame=() => {
    let name=prompt("Nhập tên game cần xóa:").trim();
    const index=games.findIndex((game) => game.name===name);
    if(index===-1){
        alert("Tên game ko tồn tại!");
        return;
    } else {
        const removed=name[index];
        const confirm=prompt(`Bạn có chắc chắn muốn xóa game ${name}?`).trim();
        if(!confirm || confirm.toLowerCase()==="đồng ý" || confirm.toLowerCase()==="y"){
            games.splice(index, 1);
            alert("Xóa thành công");
        } else {
            alert("Thất bại!");
        }
    }
};

const search=() => {
    let searchChoice=+(prompt(`Lựa chọn cách kiểm tra
1. Theo tên game
2. Theo thể loại`).trim());
    if(isNaN(searchChoice) || searchChoice<1 || searchChoice>2){
        alert(`Ko có lựa chọn ${searchChoice}. Chỉ chọn 1 trong 2 cái trên!`);
    } else {
        switch(searchChoice){
            case 1:
                let name=prompt("Nhập tên game cần tìm:").trim();
                const list=games.filter((game) => {
                    const match=game.name.includes(name);
                    return match;
                });
                if(list.length===0){
                    alert("Game này chưa tồn tại!");
                } else {
                    let result="Game tìm thấy là:\n";
                    list.forEach((game) => {
                        result+=`ID: ${game.id} | Tên game: ${game.name} | Giá: ${game.price.toLocaleString("vi-VN")} VNĐ | Thể loại: ${game.type} | Nhà phát hành: ${game.publisher} | Số lượng: ${game.stocks} bản\n`                   });
                    alert(result);
                }
                break;
            case 2:
                let type=prompt("Nhập tên game cần tìm:").trim();
                const list_2=games.filter((game) => {
                    const match=game.type.includes(type);
                    return match;
                });
                if(list_2.length===0){
                    alert("Game này chưa tồn tại!");
                } else {
                    let result="Game tìm thấy là:\n";
                    list_2.forEach((game) => {
                        result+=`ID: ${game.id} | Tên game: ${game.name} | Giá: ${game.price.toLocaleString("vi-VN")} VNĐ | Thể loại: ${game.type} | Nhà phát hành: ${game.publisher} | Số lượng: ${game.stocks} bản\n`                   });
                    alert(result);
                }
                break;
        }
    }
};
const sort=() => {
    const increasing=games.sort((a,b) => a.price-b.price);
    let ouput="Danh sách đã sắp xếp giá tăng dần:\n";
    increasing.forEach((game) => {
        ouput+=`ID: ${game.id} | Tên game: ${game.name} | Giá: ${game.price.toLocaleString("vi-VN")} VNĐ | Thể loại: ${game.type} | Nhà phát hành: ${game.publisher} | Số lượng: ${game.stocks} bản\n`;
    });
    alert(ouput);

    const decreasing=games.sort((a,b) => b.price-a.price);
    let result="Danh sách đã sắp xếp giá giảm dần:\n";
    decreasing.forEach((game) => {
        result+=`ID: ${game.id} | Tên game: ${game.name} | Giá: ${game.price.toLocaleString("vi-VN")} VNĐ | Thể loại: ${game.type} | Nhà phát hành: ${game.publisher} | Số lượng: ${game.stocks} bản\n`;
    });
    alert(result);
}

const sold=() => {
    let name=prompt("Nhập tên game cần bán:").trim();
    const found=games.find((game) => game.name===name);
    const filtered=games.filtered((game) => game.name===name)
    if(!found){
        alert("Game này chưa tồn tại!");
    } else {
        let number=+(prompt("Nhập số lượng game muốn bán").trim());
        const sastify=games.find((g) => g.stocks<number);
        if(isNaN(number) || sastify){
            alert("Lỗi!");
            return;
        }
    }
};

let choice;
do {
    choice=+(prompt(`==== Menu ====
1. Thêm game mới
2. Hiển thị danh sách game
3. Sửa thông tin game
4. Xóa game
5. Cập nhật hãng game
6. Tìm game
7. Sắp xếp theo khoảng giá
8. Bán game
0. Thoát`).trim());
    switch (choice){
        case 0:
            alert("Cảm ơn và hẹn gặp lại!");
            break;
        case 1:
            create();
            break;
        case 2:
            display();
            break;
        case 3:
            update();
            break;
        case 4:
            deleteGame();
            break;
        case 5:
            break;
        case 6:
            search();
            break;
        case 7:
            sort();
            break;
        case 8:
            break;
        default:
            alert(`Ko có lựa chọn ${choice}. Vui lòng chỉ nhập từ 0-8!`);
            break;
    }
} while(choice !== 0);