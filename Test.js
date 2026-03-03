let array = [
  {
    id: `S001`,
    title: `Em cua ngay hom qua`,
    artist: `Son Tung MTP`,
    genre: `Chill`,
    duration: 80,
  },
  {
    id: `S002`,
    title: `Thien Ly oi`,
    artist: `Jack J97`,
    genre: `Rock`,
    duration: 90,
  },
  {
    id: `S003`,
    title: `Nang am xa dan`,
    artist: `Son Tung MTP`,
    genre: `Rap`,
    duration: 100,
  },
  {
    id: `S004`,
    title: `Tuong Quan`,
    artist: `Nhat Long`,
    genre: `Pop`,
    duration: 350,
  },
  {
    id: `S005`,
    title: `Cat doi noi sau`,
    artist: `Chi Phien`,
    genre: `Chill`,
    duration: 30,
  },
];
let listGenre = [`Chill`, `Rap`, `Rock`, `Pop`, `Remix`];
let idCount = 6;
function idArray() {
  let number = array.length(idCount);
  while (number < 6) {
    number = `0` + number;
  }
  idCount++;
  return `S` + number;
}
function disPlayList() {
  console.log(`Menu ban dau:`);
  if (array.length === ``) {
    console.log(`Menu chua co gi ca`);
  } else {
    console.table(array);
  }
}

function deleteArray() {
  let keyword = prompt("Nhập ID hoặc Tên cần xóa:");
  let index = array.findIndex((text) => {
    return (
      text.id.toLowerCase() === keyword.toLowerCase() ||
      text.artist.toLowerCase() === keyword.toLowerCase()
    );
  });

  if (index === -1) {
    console.log("Không tìm thấy nghệ sĩ phù hợp!");
  } else {
    if (confirm("Bạn có chắc muốn xóa " + array[index].artist + "?")) {
      array.splice(index, 1);
      console.log("Xóa thành công!");
      disPlayList();
    }
  }
}

function searchArray() {
  let key = prompt("Nhập ID hoặc Tên cần tìm:");
  if (!key) return;

  let results = array.filter((text) => {
    let matchId = text.id.toLowerCase().includes(key.toLowerCase());
    let matchArtist = text.artist.toLowerCase().includes(key.toLowerCase());
    return matchId || matchArtist;
  });

  if (results.length > 0) {
    console.log("--- KẾT QUẢ TÌM KIẾM CHO: " + key + " ---");
    console.table(results);
  } else {
    console.log("Không tìm thấy kết quả nào!");
  }
}

function updateArray() {
  let keyword = prompt("Nhập ID hoặc Tên cần sửa:");
  let item = array.find((text) => {
    return (
      text.id.toLowerCase() === keyword.toLowerCase() ||
      text.artist.toLowerCase() === keyword.toLowerCase()
    );
  });

  if (item) {
    let newDuration = +prompt("Thời lượng mới:", item.duration);
    if (newDuration >= 1 && newDuration <= 100) {
      item.duration = newDuration;
      console.log("Đã cập nhật chỉ số cho " + item.artist);
      disPlayList();
    } else {
      alert("Thông số không hợp lệ!");
    }
  } else {
    alert("Không tìm thấy nghệ sĩ!");
  }
}

function sortArray() {
  let type = prompt("1. Duration tăng dần | 2. Duration giảm dần");
  array.sort((a, b) => {
    if (type === "1") {
      return a.duration - b.duration;
    } else {
      return b.duration - a.duration;
    }
  });
  console.log("Sắp xếp hoàn tất!");
  disPlayList;
}

let choice;
do {
  choice = +prompt(
    `======HỆ THỐNG QUẢN LÝ PLAYLIST NHẠC YÊU THÍCH======\n
      1. Danh sách playlist\n
      2. Thêm bài hát\n
      3. Xóa bài hát\n
      4. Cập nhật thông tin bài hát\n
      5. Tìm bài hát\n
      6. Lọc bài hát theo thể loại\n
      7. Tính tổng thời lượng playlist\n
      8. Sắp xếp play list theo thời lượng\n
      9. Xác định trend nhạc\n
      10. Thoát chương trình\n 
      Mời bạn nhập lựa chọn:\n`,
  );

  switch (choice) {
    case 1:
      disPlayList();
      break;
    case 2:
      break;
    case 3:
      deleteArray();
      break;
    case 4:
      updateArray();
      break;
    case 5:
      searchArray();
      break;
    case 6:
      break;
    case 7:
      let totalDuration = array.reduce((sum, text) => {
        return sum + text.duration;
      }, 0);
      console.log("Tổng thời lượng:" + totalDuration);
      break;
    case 8:
      sortArray();
      break;
    case 9:
      break;
    case 10:
      alert("Tạm biệt! Hẹn gặp lại.");
      break;
    default:
      alert("Lựa chọn không hợp lệ!");
      break;
  }
} while (choice !== 10);
