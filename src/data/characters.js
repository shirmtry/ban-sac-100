export const EXPRESSIONS = [
  { id: 'neutral', label: 'Tự nhiên', icon: '😌', description: 'Bình thản, thoải mái' },
  { id: 'happy', label: 'Vui vẻ', icon: '😊', description: 'Nụ cười rạng rỡ' },
  { id: 'sad', label: 'Buồn', icon: '🥺', description: 'Một chút trầm tư' },
  { id: 'angry', label: 'Giận dỗi', icon: '😠', description: 'Đôi mày cau lại' },
  { id: 'surprised', label: 'Ngạc nhiên', icon: '😮', description: 'Ồ, thật bất ngờ!' },
  { id: 'laugh', label: 'Cười lớn', icon: '😆', description: 'Niềm vui vỡ òa' },
  { id: 'wink', label: 'Nháy mắt', icon: '😉', description: 'Tinh nghịch một chút' },
  { id: 'sleepy', label: 'Buồn ngủ', icon: '😴', description: 'Cần một giấc ngủ ngon' },
];

const names = [
  'Minh An','Bảo Nhi','Gia Huy','Tuệ Lâm','Khánh Nam','Mộc Miên','Đức Minh','An Nhiên','Nhật Khang','Diệu Anh',
  'Bảo Long','Khánh Linh','Thiên Phúc','Hà My','Tuấn Kiệt','Ngọc Hân','Quang Anh','Thanh Trúc','Đăng Khoa','Yến Nhi',
  'Minh Quân','Phương Anh','Hoàng Sơn','Thảo Nguyên','Hải Đăng','Tường Vy','Duy Khánh','Mai Chi','Quốc Bảo','Hồng Nhung',
  'Anh Tú','Linh Đan','Trọng Nhân','Ngọc Diệp','Gia Bách','Hương Giang','Việt Anh','Bích Ngọc','Thành Đạt','Quỳnh Anh',
  'Trung Hiếu','Hoài An','Phúc Lâm','Minh Thư','Hữu Nghĩa','Kim Ngân','Duy Phong','Như Ý','Bình Minh','Cẩm Tú',
  'Đức Hải','Phương Thảo','Thiện Tâm','Thu Hà','Quang Vinh','Thanh Mai','Mạnh Hùng','Trà My','Hồng Phúc','Tuyết Lan',
  'Hải Nam','Ngọc Lan','Văn Lộc','Hạnh Dung','Xuân Trường','Yến Phương','Đình Khang','Bảo Trân','Công Thành','Mỹ Duyên',
  'Tấn Phát','Thu Hương','Đức Tài','Thanh Vân','Hữu Thọ','Kim Liên','Minh Triết','Ánh Hồng','Quốc Hưng','Cẩm Vân',
  'Văn Bình','Ngọc Ánh','Xuân Bách','Thúy Hằng','Đức Chính','Hồng Đào','Hải Châu','Thanh Tâm','Trọng Tín','Bích Hà',
  'Phúc An','Diệu Hương','Hữu Đức','Ngọc Quế','Văn Thiện','Xuân Mai','Minh Thái','Tuyết Hạnh','Đình Phúc','Lan Chi',
];
const skins = ['#f2c7a5','#dfac85','#c98f69','#b77751','#f7d5b6','#9c6548','#e9b78e','#d69a77'];
const hairs = ['#302822','#39281f','#201f22','#573b2e','#704a31','#292c33','#45352e','#4b3634'];
const palettes = [
  { shirt:'#4d9c91', accent:'#f5cc64', bg:'#e1eee5', pants:'#344e57' },
  { shirt:'#e38e79', accent:'#f4d994', bg:'#f8e5dc', pants:'#544354' },
  { shirt:'#6d91bd', accent:'#f6c769', bg:'#e0e9f3', pants:'#35435b' },
  { shirt:'#aa94bc', accent:'#e7b0bf', bg:'#eee7f4', pants:'#554160' },
  { shirt:'#ddb457', accent:'#f7e7ba', bg:'#f5eed7', pants:'#50594a' },
  { shirt:'#dc785e', accent:'#8ba798', bg:'#f7e1d5', pants:'#4e4851' },
  { shirt:'#7f9a71', accent:'#edbf72', bg:'#e6edda', pants:'#3e5146' },
  { shirt:'#ca839a', accent:'#efcf86', bg:'#f5e1e9', pants:'#54435c' },
  { shirt:'#708b9c', accent:'#d5b78a', bg:'#e1e9ec', pants:'#364656' },
  { shirt:'#ab8264', accent:'#dab36a', bg:'#efe5d8', pants:'#484f48' },
];
const ageStarts = [5,10,15,20,26,33,41,50,62,74];
const ageWidths = [5,5,5,6,7,8,9,12,12,11];
const hobbies = ['vẽ những điều nhỏ bé','khám phá bầu trời','chăm khu vườn xanh','lưu lại những khoảnh khắc','kể những câu chuyện vui','làm đồ thủ công','đọc sách bên cửa sổ','đi dạo lúc bình minh','khám phá những món ăn','chụp lại góc phố quen'];
const traits = ['Tò mò','Ấm áp','Sáng tạo','Điềm tĩnh','Tinh nghịch','Lạc quan','Tỉ mỉ','Tự tin','Mơ mộng','Chân thành'];
const jobs = ['Người kể chuyện','Nhà thiết kế','Thợ làm gốm','Người làm vườn','Nhiếp ảnh gia','Đầu bếp','Kiến trúc sư','Người viết sách','Nghệ nhân','Giáo viên'];
const maleHair = ['sweep','crop','curls','spikes','wave','part'];
const femaleHair = ['bob','bun','long','pigtails','wave','ponytail','curls','braids'];
export function ageGroup(age) {
  if (age < 10) return 'Trẻ em';
  if (age < 18) return 'Thiếu niên';
  if (age < 35) return 'Thanh niên';
  if (age < 60) return 'Trung niên';
  return 'Cao tuổi';
}
export const CHARACTERS = names.map((name, index) => {
  const group = Math.floor(index / 10);
  const female = index % 2 === 1;
  const age = ageStarts[group] + ((index * 7 + group * 3) % ageWidths[group]);
  const palette = palettes[(index * 3 + group) % palettes.length];
  const hair = age >= 62 ? ['#b9b5ac','#d2cec3','#8b8b85','#ece7dc'][(index + group) % 4] : hairs[(index * 3 + group) % hairs.length];
  const hairStyle = female ? femaleHair[(Math.floor(index / 2) + group) % femaleHair.length] : maleHair[(Math.floor(index / 2) + group) % maleHair.length];
  const role = age < 10 ? 'Nhà thám hiểm nhí' : age < 18 ? 'Tuổi trẻ đầy ước mơ' : age >= 65 ? 'Người giữ ký ức' : jobs[(index + group * 3) % jobs.length];
  return {
    id: `bs-${String(index + 1).padStart(3, '0')}`, number: index + 1, name, age,
    gender: female ? 'Nữ' : 'Nam', female, ageGroup: ageGroup(age), role,
    trait: traits[(index * 3 + group) % traits.length],
    bio: `${name}, ${age} tuổi, thích ${hobbies[(index + group * 3) % hobbies.length]}. Luôn mang theo một chút ${traits[(index + 2) % traits.length].toLocaleLowerCase('vi')} và một câu chuyện của riêng mình.`,
    skin: skins[(index + group * 3) % skins.length], hair, hairStyle, ...palette,
    glasses: index % 7 === 3 || (age > 55 && index % 3 === 0),
    freckles: index % 6 === 1, beard: !female && age >= 30 && index % 6 === 0,
    earrings: female && age >= 16 && index % 4 === 1,
    headWidth: 0.96 + ((index * 7) % 7) * 0.012 + (index % 3) * 0.025,
    headHeight: age < 10 ? 1.01 : 1.03 + (index % 5) * 0.025,
    eyeSpacing: 0.25 + (index % 4) * 0.012,
    noseSize: 0.085 + (index % 4) * 0.012,
    shirtStyle: index % 4,
    seed: index + 1,
  };
});
export const CHARACTER_BY_ID = Object.assign(Object.create(null),Object.fromEntries(CHARACTERS.map(c => [c.id,c])));
export function normalize(text) {
  return text.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[đĐ]/g, 'd').toLowerCase();
}
