/**
 * [MINIDISC Inventory Management System]
 * 173대 데이터 전수 매핑 및 로컬 스토리지 강제 초기화 엔진 탑재
 */
let dragSourceEl = null; // 드래그 앤 드롭을 위한 전역 변수 추가

// 다크테마와 어울리는 미니디스크(MD) 형태의 기본 SVG 벡터 아이콘 생성
const DEFAULT_IMAGE = "data:image/svg+xml;charset=UTF-8,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22%3E%3Crect width=%22100%22 height=%22100%22 fill=%22%23252526%22 rx=%228%22/%3E%3Crect x=%2220%22 y=%2215%22 width=%2260%22 height=%2270%22 rx=%224%22 fill=%22%232d2d2d%22 stroke=%22%233b3b3b%22 stroke-width=%222%22/%3E%3Ccircle cx=%2250%22 cy=%2255%22 r=%2214%22 fill=%22%231e1e1e%22 stroke=%22%23444%22 stroke-width=%222%22/%3E%3Crect x=%2235%22 y=%2215%22 width=%2230%22 height=%2215%22 fill=%22%231e1e1e%22 stroke=%22%233b3b3b%22 stroke-width=%222%22/%3E%3C/svg%3E";

const colorMap = {
  '화이트': '#ffffff', '검정': '#1e293b', '실버': '#cbd5e1', '그레이': '#6b7280',
  '레드': '#ef4444', '오렌지': '#f97316', '노랑': '#eab308', '블루': '#3b82f6', '그린': '#22c55e',
  '핑크': '#ec4899'
};

const defaultDevices = [
  { id: 'd1', stickyNum: '1', brand: 'SHARP', model: 'MD-DS8', color: '화이트', image: '', notes: '', remote: 'O', battery: 'O', repair: '정상', isDeleted: false },
  { id: 'd2', stickyNum: '2', brand: 'SONY', model: 'MZ-R900', color: '화이트', image: '', notes: '', remote: 'X', battery: 'O', repair: '정상', isDeleted: false },
  { id: 'd3', stickyNum: '3', brand: 'PANASONIC', model: 'SJ-MR220', color: '화이트', image: '', notes: '리모컨 우측 안나옴', remote: 'O', battery: 'X', repair: '정상', isDeleted: false },
  { id: 'd4', stickyNum: '4', brand: 'SHARP', model: 'MD-ST521-B', color: '화이트', image: '', notes: '', remote: 'O', battery: 'X', repair: '정상', isDeleted: false },
  { id: 'd5', stickyNum: '5', brand: 'SONY', model: 'MD-MT200', color: '화이트', image: '', notes: '', remote: 'O', battery: 'X', repair: '정상', isDeleted: false },
  { id: 'd6', stickyNum: '6', brand: 'SHARP', model: 'MD-MS100', color: '화이트', image: '', notes: '', remote: 'X', battery: 'X', repair: '정상', isDeleted: false },
  { id: 'd7', stickyNum: '7', brand: 'SHARP', model: 'MD-ST531-A', color: '화이트', image: '', notes: '', remote: 'O', battery: 'X', repair: '정상', isDeleted: false },
  { id: 'd8', stickyNum: '8', brand: 'SONY', model: 'MZ-E55', color: '화이트', image: '', notes: '', remote: 'O', battery: 'O', repair: '정상', isDeleted: false },
  { id: 'd9', stickyNum: '9', brand: 'SHARP', model: 'MD-MT831', color: '화이트', image: '', notes: '', remote: 'X', battery: 'X', repair: '정상', isDeleted: false },
  { id: 'd10', stickyNum: '10', brand: 'KENWOOD', model: 'DMC-Q55', color: '화이트', image: '', notes: '리모컨 액정나감, 조작은잘됨', remote: 'O', battery: 'X', repair: '정상', isDeleted: false },
  { id: 'd11', stickyNum: '11', brand: 'SHARP', model: 'MD-SS33-B', color: '화이트', image: '', notes: '엘릭병원 출신', remote: 'O', battery: 'X', repair: '퇴원', isDeleted: false },
  { id: 'd12', stickyNum: '12', brand: 'SHARP', model: 'MD-MS702-H', color: '화이트', image: '', notes: '', remote: 'X', battery: 'X', repair: '정상', isDeleted: false },
  { id: 'd13', stickyNum: '13', brand: 'SONY', model: 'MZ-EH50', color: '화이트', image: '', notes: '', remote: 'X', battery: 'X', repair: '정상', isDeleted: false },
  { id: 'd14', stickyNum: '14', brand: 'SONY', model: 'MZ-E75', color: '화이트', image: '', notes: '', remote: 'O', battery: 'O', repair: '정상', isDeleted: false },
  { id: 'd15', stickyNum: '15', brand: 'SHARP', model: 'MD-MD722-S', color: '화이트', image: '', notes: '', remote: 'X', battery: 'O', repair: '정상', isDeleted: false },
  { id: 'd16', stickyNum: '16', brand: 'KENWOOD', model: 'DMC-Q33', color: '화이트', image: '', notes: '도색 떨어짐, 액정 사망직전', remote: 'O', battery: 'X', repair: '정상', isDeleted: false },
  { id: 'd17', stickyNum: '17', brand: 'SHARP', model: 'MD-ST531-P', color: '화이트', image: '', notes: '', remote: 'O', battery: 'O', repair: '정상', isDeleted: false },
  { id: 'd18', stickyNum: '18', brand: 'SHARP', model: 'MD-ST521-A', color: '화이트', image: '', notes: '', remote: 'O', battery: 'X', repair: '정상', isDeleted: false },
  { id: 'd19', stickyNum: '19', brand: 'SONY', model: 'MZ-EH50', color: '화이트', image: '', notes: '리모컨 오작동 없음', remote: 'O', battery: 'O', repair: '정상', isDeleted: false },
  { id: 'd20', stickyNum: '20', brand: 'SHARP', model: 'MD-SS312-A', color: '화이트', image: '', notes: '', remote: 'X', battery: 'O', repair: '정상', isDeleted: false },
  { id: 'd21', stickyNum: '21', brand: 'SONY', model: 'MZ-R90', color: '화이트', image: '', notes: '', remote: 'X', battery: 'X', repair: '정상', isDeleted: false },
  { id: 'd22', stickyNum: '22', brand: 'AIWA', model: 'AM-F80', color: '화이트', image: '', notes: '엘릭병원 출신', remote: 'O', battery: 'O', repair: '퇴원', isDeleted: false },
  { id: 'd23', stickyNum: '23', brand: 'SHARP', model: 'MD-MS702-H', color: '화이트', image: '', notes: '', remote: 'X', battery: 'X', repair: '정상', isDeleted: false },
  { id: 'd24', stickyNum: '24', brand: 'SONY', model: 'MZ-N10', color: '화이트', image: '', notes: '', remote: 'X', battery: 'O', repair: '정상', isDeleted: false },
  { id: 'd25', stickyNum: '25', brand: 'SONY', model: 'MZ-E25', color: '화이트', image: '', notes: '리모컨 오작동 없음', remote: 'O', battery: 'X', repair: '정상', isDeleted: false },
  { id: 'd26', stickyNum: '26', brand: 'SHARP', model: 'MD-M25', color: '화이트', image: '', notes: '18650 사용가능', remote: 'O', battery: 'X', repair: '정상', isDeleted: false },
  { id: 'd27', stickyNum: '27', brand: 'SONY', model: 'MZ-R900', color: '화이트', image: '', notes: '엘릭병원 출신', remote: 'O', battery: 'X', repair: '퇴원', isDeleted: false },
  { id: 'd28', stickyNum: '28', brand: 'SONY', model: 'MZ-R91', color: '화이트', image: '', notes: '', remote: 'X', battery: 'O', repair: '정상', isDeleted: false },
  { id: 'd29', stickyNum: '29', brand: 'PANASONIC', model: 'SJ-MR50', color: '화이트', image: '', notes: '스피커로 소리우선이라 리모컨 필수, 단자헐거움', remote: 'O', battery: 'O', repair: '정상', isDeleted: false },
  { id: 'd30', stickyNum: '30', brand: 'SHARP', model: 'MD-ST521-P', color: '화이트', image: '', notes: '엘릭병원 출신', remote: 'O', battery: 'X', repair: '퇴원', isDeleted: false },
  { id: 'd31', stickyNum: '31', brand: 'SONY', model: 'MZ-RH1', color: '화이트', image: '', notes: '미품, 양쪽 액정 살아있음', remote: 'O', battery: 'X', repair: '정상', isDeleted: false },
  { id: 'd32', stickyNum: '32', brand: 'SONY', model: 'MZ-E90', color: '화이트', image: '', notes: '리모컨 오작동 없음', remote: 'O', battery: 'X', repair: '정상', isDeleted: false },
  { id: 'd33', stickyNum: '33', brand: 'SHARP', model: 'MD-DS33-S', color: '화이트', image: '', notes: '', remote: 'O', battery: 'X', repair: '정상', isDeleted: false },
  { id: 'd34', stickyNum: '34', brand: 'SONY', model: 'MZ-NH1', color: '화이트', image: '', notes: '', remote: 'O', battery: 'X', repair: '정상', isDeleted: false },
  { id: 'd35', stickyNum: '35', brand: 'SONY', model: 'MZ-R90', color: '화이트', image: '', notes: '', remote: 'O', battery: 'O', repair: '정상', isDeleted: false },
  { id: 'd36', stickyNum: '36', brand: 'SONY', model: 'MZ-R90', color: '화이트', image: '', notes: 'R90중에 젤 상태좋음', remote: 'O', battery: 'O', repair: '정상', isDeleted: false },
  { id: 'd37', stickyNum: '37', brand: 'SONY', model: 'MZ-E25', color: '화이트', image: '', notes: '', remote: 'O', battery: 'X', repair: '정상', isDeleted: false },
  { id: 'd38', stickyNum: '38', brand: 'SONY', model: 'MZ-E909', color: '화이트', image: '', notes: '리모컨 고장 액정대용', remote: 'O', battery: 'O', repair: '정상', isDeleted: false },
  { id: 'd39', stickyNum: '39', brand: 'SHARP', model: 'MD-DS33-P', color: '화이트', image: '', notes: '', remote: 'O', battery: 'X', repair: '정상', isDeleted: false },
  { id: 'd40', stickyNum: '40', brand: 'AIWA', model: 'AM-CL33', color: '화이트', image: '', notes: '', remote: 'O', battery: 'X', repair: '정상', isDeleted: false },
  { id: 'd41', stickyNum: '41', brand: 'KENWOOD', model: 'DMC-S33', color: '화이트', image: '', notes: '', remote: 'O', battery: 'X', repair: '정상', isDeleted: false },
  { id: 'd42', stickyNum: '42', brand: 'SONY', model: 'MZ-E25', color: '화이트', image: '', notes: '', remote: 'O', battery: 'X', repair: '정상', isDeleted: false },
  { id: 'd43', stickyNum: '43', brand: 'SONY', model: 'MZ-DH710', color: '화이트', image: '', notes: '엘릭병원 출신', remote: 'X', battery: 'X', repair: '퇴원', isDeleted: false },
  { id: 'd44', stickyNum: '44', brand: 'JVC', model: 'XM-PX501', color: '화이트', image: '', notes: '엘릭병원 출신', remote: 'O', battery: 'X', repair: '퇴원', isDeleted: false },
  { id: 'd45', stickyNum: '45', brand: 'SONY', model: 'MZ-E610', color: '화이트', image: '', notes: '', remote: 'O', battery: 'O', repair: '정상', isDeleted: false },
  { id: 'd46', stickyNum: '46', brand: 'SONY', model: 'MZ-E45', color: '화이트', image: '', notes: '', remote: 'X', battery: 'O', repair: '정상', isDeleted: false },
  { id: 'd47', stickyNum: '47', brand: 'AIWA', model: 'AM-F3', color: '화이트', image: '', notes: '통전, 보드사망 추정', remote: 'X', battery: 'X', repair: '정상', isDeleted: false },
  { id: 'd48', stickyNum: '48', brand: 'PANASONIC', model: 'SJ-MJ10', color: '화이트', image: '', notes: '리모컨 오작동 없음', remote: 'O', battery: 'X', repair: '정상', isDeleted: false },
  { id: 'd49', stickyNum: '49', brand: 'SHARP', model: 'MD-MS200', color: '화이트', image: '', notes: '', remote: 'X', battery: 'X', repair: '정상', isDeleted: false },
  { id: 'd50', stickyNum: '50', brand: 'PANASONIC', model: 'SJ-MJ35', color: '화이트', image: '', notes: '', remote: 'O', battery: 'O', repair: '정상', isDeleted: false },
  { id: 'd51', stickyNum: '51', brand: 'KENWOOD', model: 'DMC-K5', color: '화이트', image: '', notes: '', remote: 'O', battery: 'X', repair: '정상', isDeleted: false },
  { id: 'd52', stickyNum: '52', brand: 'SONY', model: 'MZ-N1', color: '화이트', image: '', notes: '', remote: 'O', battery: 'O', repair: '정상', isDeleted: false },
  { id: 'd53', stickyNum: '53', brand: 'SONY', model: 'MZ-N1', color: '화이트', image: '', notes: '배터리커버 투명 3D프린트', remote: 'O', battery: 'O', repair: '정상', isDeleted: false },
  { id: 'd54', stickyNum: '54', brand: 'SHARP', model: 'MD-DR7-A', color: '화이트', image: '', notes: '', remote: 'O', battery: 'O', repair: '정상', isDeleted: false },
  { id: 'd55', stickyNum: '55', brand: 'SONY', model: 'MZ-E2', color: '화이트', image: '', notes: '배터리 개조 16650', remote: 'X', battery: 'X', repair: '정상', isDeleted: false },
  { id: 'd56', stickyNum: '56', brand: 'SONY', model: 'MZ-N920', color: '화이트', image: '', notes: '', remote: 'O', battery: 'O', repair: '정상', isDeleted: false },
  { id: 'd57', stickyNum: '57', brand: 'PANASONIC', model: 'SJ-MJ97', color: '화이트', image: '', notes: '엘릭병원출신', remote: 'O', battery: 'O', repair: '퇴원', isDeleted: false },
  { id: 'd58', stickyNum: '58', brand: 'SONY', model: 'MZ-E700', color: '화이트', image: '', notes: '앨릭병원출신', remote: 'O', battery: 'X', repair: '퇴원', isDeleted: false },
  { id: 'd59', stickyNum: '59', brand: 'AIWA', model: 'AM-NX1', color: '화이트', image: '', notes: '', remote: 'O', battery: 'O', repair: '정상', isDeleted: false },
  { id: 'd60', stickyNum: '60', brand: 'JVC', model: 'XM-C17-R', color: '화이트', image: '', notes: '', remote: 'O', battery: 'O', repair: '정상', isDeleted: false },
  { id: 'd61', stickyNum: '61', brand: 'SHARP', model: 'MD-MT20', color: '화이트', image: '', notes: '', remote: 'X', battery: 'X', repair: '정상', isDeleted: false },
  { id: 'd62', stickyNum: '62', brand: 'PANASONIC', model: 'SJ-MR100', color: '화이트', image: '', notes: '', remote: 'O', battery: 'X', repair: '정상', isDeleted: false },
  { id: 'd63', stickyNum: '63', brand: 'SHARP', model: 'IM-MT899', color: '화이트', image: '', notes: '', remote: 'X', battery: 'O', repair: '정상', isDeleted: false },
  { id: 'd64', stickyNum: '64', brand: 'SONY', model: 'MZ-E720', color: '화이트', image: '', notes: '리모컨 줄 액상 보강', remote: 'O', battery: 'O', repair: '정상', isDeleted: false },
  { id: 'd65', stickyNum: '65', brand: 'KENWOOD', model: 'DMC-J7R', color: '화이트', image: '', notes: '', remote: 'O', battery: 'X', repair: '정상', isDeleted: false },
  { id: 'd66', stickyNum: '66', brand: 'SHARP', model: 'MD-MS701S', color: '화이트', image: '', notes: '', remote: 'X', battery: 'X', repair: '정상', isDeleted: false },
  { id: 'd67', stickyNum: '67', brand: 'SONY', model: 'MZ-N10', color: '화이트', image: '', notes: '', remote: 'O', battery: 'O', repair: '정상', isDeleted: false },
  { id: 'd68', stickyNum: '68', brand: 'SONY', model: 'MZ-E730', color: '화이트', image: '', notes: '', remote: 'O', battery: 'O', repair: '정상', isDeleted: false },
  { id: 'd69', stickyNum: '69', brand: 'SONY', model: 'MZ-E900', color: '화이트', image: '', notes: '', remote: 'O', battery: 'X', repair: '정상', isDeleted: false },
  { id: 'd70', stickyNum: '70', brand: 'AIWA', model: 'AM-HX50', color: '화이트', image: '', notes: '', remote: 'X', battery: 'O', repair: '정상', isDeleted: false },
  { id: 'd71', stickyNum: '71', brand: 'SONY', model: 'MZ-E77', color: '화이트', image: '', notes: '', remote: 'O', battery: 'O', repair: '정상', isDeleted: false },
  { id: 'd72', stickyNum: '72', brand: 'SONY', model: 'MZ-E620', color: '화이트', image: '', notes: '', remote: 'X', battery: 'X', repair: '정상', isDeleted: false },
  { id: 'd73', stickyNum: '73', brand: 'SONY', model: 'MZ-E800', color: '화이트', image: '', notes: '액정사망 눕히면 희미하게 보임', remote: 'X', battery: 'X', repair: '정상', isDeleted: false },
  { id: 'd74', stickyNum: '74', brand: 'AIWA', model: 'AM-HX77', color: '화이트', image: '', notes: '버튼오작동이 있었으나 정상화됨', remote: 'X', battery: 'X', repair: '정상', isDeleted: false },
  { id: 'd75', stickyNum: '75', brand: 'SONY', model: 'MZ-E620', color: '화이트', image: '', notes: '', remote: 'X', battery: 'X', repair: '정상', isDeleted: false },
  { id: 'd76', stickyNum: '76', brand: 'PANASONIC', model: 'SJ-MJ17', color: '화이트', image: '', notes: '작동빠름', remote: 'X', battery: 'X', repair: '정상', isDeleted: false },
  { id: 'd77', stickyNum: '77', brand: 'SONY', model: 'MZ-N920', color: '화이트', image: '', notes: '', remote: 'X', battery: 'X', repair: '정상', isDeleted: false },
  { id: 'd78', stickyNum: '78', brand: 'SONY', model: 'MZ-E620', color: '화이트', image: '', notes: '', remote: 'X', battery: 'X', repair: '정상', isDeleted: false },
  { id: 'd79', stickyNum: '79', brand: 'SONY', model: 'MZ-N910', color: '화이트', image: '', notes: '', remote: 'X', battery: 'X', repair: '정상', isDeleted: false },
  { id: 'd80', stickyNum: '80', brand: 'PANASONIC', model: 'SJ-MR200', color: '화이트', image: '', notes: '', remote: 'X', battery: 'X', repair: '정상', isDeleted: false },
  { id: 'd81', stickyNum: '81', brand: 'SONY', model: 'MZ-E620', color: '화이트', image: '', notes: '', remote: 'X', battery: 'X', repair: '정상', isDeleted: false },
  { id: 'd82', stickyNum: '82', brand: 'SONY', model: 'MZ-NH900', color: '화이트', image: '', notes: '엘릭병원 출신 로딩 1분 전투형', remote: 'X', battery: 'X', repair: '퇴원', isDeleted: false },
  { id: 'd83', stickyNum: '83', brand: 'JVC', model: 'XM-ZX5P', color: '화이트', image: '', notes: '엘릭병원 출신', remote: 'X', battery: 'X', repair: '퇴원', isDeleted: false },
  { id: 'd84', stickyNum: '84', brand: 'SONY', model: 'MZ-E620', color: '화이트', image: '', notes: '', remote: 'X', battery: 'X', repair: '정상', isDeleted: false },
  { id: 'd85', stickyNum: '85', brand: 'PANASONIC', model: 'SJ-MJ80', color: '화이트', image: '', notes: '', remote: 'X', battery: 'X', repair: '정상', isDeleted: false },
  { id: 'd86', stickyNum: '86', brand: 'SONY', model: 'MZ-E909', color: '화이트', image: '', notes: '49g 가벼움', remote: 'X', battery: 'X', repair: '정상', isDeleted: false },
  { id: 'd87', stickyNum: '87', brand: 'SONY', model: 'MZ-E620', color: '화이트', image: '', notes: '', remote: 'X', battery: 'X', repair: '정상', isDeleted: false },
  { id: 'd88', stickyNum: '88', brand: 'PANASONIC', model: 'SJ-MR230', color: '화이트', image: '', notes: '', remote: 'X', battery: 'X', repair: '정상', isDeleted: false },
  { id: 'd89', stickyNum: '89', brand: 'PANASONIC', model: 'SJ-MJ55', color: '화이트', image: '', notes: '작동음이 조용함', remote: 'X', battery: 'X', repair: '정상', isDeleted: false },
  { id: 'd90', stickyNum: '90', brand: 'AIWA', model: 'AM-F90', color: '화이트', image: '', notes: '', remote: 'X', battery: 'X', repair: '정상', isDeleted: false },
  { id: 'd91', stickyNum: '91', brand: 'SHARP', model: 'MD-MT66', color: '화이트', image: '', notes: '', remote: 'X', battery: 'X', repair: '정상', isDeleted: false },
  { id: 'd92', stickyNum: '92', brand: 'SONY', model: 'MZ-N10', color: '화이트', image: '', notes: '', remote: 'X', battery: 'O', repair: '정상', isDeleted: false },
  { id: 'd93', stickyNum: '93', brand: 'KENWOOD', model: 'DMC-S55', color: '화이트', image: '', notes: '', remote: 'O', battery: 'X', repair: '정상', isDeleted: false },
  { id: 'd94', stickyNum: '94', brand: 'KENWOOD', model: 'DMC-S33', color: '화이트', image: '', notes: '', remote: 'X', battery: 'X', repair: '정상', isDeleted: false },
  { id: 'd95', stickyNum: '95', brand: 'SONY', model: 'MZ-E630', color: '화이트', image: '', notes: '엘릭병원출신', remote: 'X', battery: 'X', repair: '퇴원', isDeleted: false },
  { id: 'd96', stickyNum: '96', brand: 'KENWOOD', model: 'DMC-L7R', color: '화이트', image: '', notes: '', remote: 'X', battery: 'X', repair: '정상', isDeleted: false },
  { id: 'd97', stickyNum: '97', brand: 'SHARP', model: 'MD-MT770', color: '화이트', image: '', notes: '', remote: 'X', battery: 'X', repair: '정상', isDeleted: false },
  { id: 'd98', stickyNum: '98', brand: 'PIONEER', model: 'PMD-P5', color: '화이트', image: '', notes: '', remote: 'X', battery: 'X', repair: '정상', isDeleted: false },
  { id: 'd99', stickyNum: '99', brand: 'SONY', model: 'MZ-E501', color: '화이트', image: '', notes: '엘릭병원 출신', remote: 'X', battery: 'X', repair: '퇴원', isDeleted: false },
  { id: 'd100', stickyNum: '100', brand: 'SONY', model: 'MZ-EH50', color: '화이트', image: '', notes: '', remote: 'X', battery: 'X', repair: '정상', isDeleted: false },
  { id: 'd101', stickyNum: '101', brand: 'PIONEER', model: 'PMD-P3-S', color: '화이트', image: '', notes: '엘릭병원 출신', remote: 'X', battery: 'X', repair: '퇴원', isDeleted: false },
  { id: 'd102', stickyNum: '102', brand: 'SONY', model: 'MZ-R910', color: '화이트', image: '', notes: '', remote: 'X', battery: 'X', repair: '정상', isDeleted: false },
  { id: 'd103', stickyNum: '103', brand: 'SONY', model: 'MZ-EH70', color: '화이트', image: '', notes: '', remote: 'X', battery: 'X', repair: '정상', isDeleted: false },
  { id: 'd104', stickyNum: '104', brand: 'SONY', model: 'MZ-R909', color: '화이트', image: '', notes: '재생소음있음', remote: 'X', battery: 'X', repair: '정상', isDeleted: false },
  { id: 'd105', stickyNum: '105', brand: 'SHARP', model: 'MD-DS55-P', color: '화이트', image: '', notes: '엘릭병원 출신', remote: 'X', battery: 'X', repair: '퇴원', isDeleted: false },
  { id: 'd106', stickyNum: '106', brand: 'SHARP', model: 'MD-MT831-S', color: '화이트', image: '', notes: '', remote: 'X', battery: 'X', repair: '정상', isDeleted: false },
  { id: 'd107', stickyNum: '107', brand: 'SONY', model: 'MZ-E70', color: '화이트', image: '', notes: '배터리접점 철사보강', remote: 'X', battery: 'X', repair: '정상', isDeleted: false },
  { id: 'd108', stickyNum: '108', brand: 'KENWOOD', model: 'DMC-Q33', color: '화이트', image: '', notes: '', remote: 'O', battery: 'X', repair: '정상', isDeleted: false },
  { id: 'd109', stickyNum: '109', brand: 'JVC', model: 'XM-PX501', color: '화이트', image: '', notes: '엘릭병원 출신', remote: 'X', battery: 'X', repair: '퇴원', isDeleted: false },
  { id: 'd110', stickyNum: '110', brand: 'PANASONIC', model: 'SJ-MR240', color: '화이트', image: '', notes: '', remote: 'O', battery: 'O', repair: '정상', isDeleted: false },
  { id: 'd111', stickyNum: '111', brand: 'KENWOOD', model: 'DMC-S55', color: '화이트', image: '', notes: '', remote: 'X', battery: 'X', repair: '정상', isDeleted: false },
  { id: 'd112', stickyNum: '112', brand: 'SONY', model: 'MZ-RH1', color: '화이트', image: '', notes: '액정교체 완료', remote: 'O', battery: 'X', repair: '퇴원', isDeleted: false },
  { id: 'd113', stickyNum: '113', brand: 'AIWA', model: 'AM-F70', color: '화이트', image: '', notes: '엘릭병원 출신', remote: 'X', battery: 'X', repair: '퇴원', isDeleted: false },
  { id: 'd114', stickyNum: '114', brand: 'AIWA', model: 'AM-F5', color: '화이트', image: '', notes: '액정나감 눕혀보면 보임', remote: 'X', battery: 'X', repair: '정상', isDeleted: false },
  { id: 'd115', stickyNum: '115', brand: 'SONY', model: 'MZ-R70', color: '화이트', image: '', notes: '', remote: 'X', battery: 'X', repair: '정상', isDeleted: false },
  { id: 'd116', stickyNum: '116', brand: 'SHARP', model: 'MD-ST600-A', color: '화이트', image: '', notes: '투명커버', remote: 'X', battery: 'X', repair: '정상', isDeleted: false },
  { id: 'd117', stickyNum: '117', brand: 'SHARP', model: 'MD-MT770-A', color: '화이트', image: '', notes: '', remote: 'X', battery: 'X', repair: '정상', isDeleted: false },
  { id: 'd118', stickyNum: '118', brand: 'AIWA', model: 'AM-F5', color: '화이트', image: '', notes: '엘릭병원 출신', remote: 'X', battery: 'X', repair: '퇴원', isDeleted: false },
  { id: 'd119', stickyNum: '119', brand: 'SONY', model: 'MZ-NH900', color: '화이트', image: '', notes: '', remote: 'X', battery: 'X', repair: '정상', isDeleted: false },
  { id: 'd120', stickyNum: '120', brand: 'VICTOR', model: 'XM-S5', color: '화이트', image: '', notes: '내장스피커 엘릭병원', remote: 'X', battery: 'X', repair: '입원', isDeleted: false },
  { id: 'd121', stickyNum: '121', brand: 'SONY', model: 'MZ-F500', color: '화이트', image: '', notes: '라디오 리모컨', remote: 'O', battery: 'X', repair: '정상', isDeleted: false },
  { id: 'd122', stickyNum: '122', brand: 'ONKYO', model: 'MD-P10', color: '화이트', image: '', notes: '엘릭병원출신', remote: 'X', battery: 'X', repair: '퇴원', isDeleted: false },
  { id: 'd123', stickyNum: '123', brand: 'SHARP', model: 'MD-MT90', color: '화이트', image: '', notes: '', remote: 'X', battery: 'X', repair: '정상', isDeleted: false },
  { id: 'd124', stickyNum: '124', brand: 'SHARP', model: 'MD-SS301-Y', color: '화이트', image: '', notes: '엘릭병원 출신', remote: 'X', battery: 'X', repair: '퇴원', isDeleted: false },
  { id: 'd125', stickyNum: '125', brand: 'SONY', model: 'MZ-N910', color: '화이트', image: '', notes: '미품', remote: 'O', battery: 'O', repair: '정상', isDeleted: false },
  { id: 'd126', stickyNum: '126', brand: 'KENWOOD', model: 'DMC-L7R', color: '화이트', image: '', notes: '전투형, 비트먼님 선물', remote: 'X', battery: 'X', repair: '정상', isDeleted: false },
  { id: 'd127', stickyNum: '127', brand: 'SONY', model: 'MZ-E30', color: '화이트', image: '', notes: '재생중 끊기는 느낌', remote: 'X', battery: 'X', repair: '정상', isDeleted: false },
  { id: 'd128', stickyNum: '128', brand: 'KENWOOD', model: 'DMC-S33', color: '화이트', image: '', notes: '리모컨 오작동 없음', remote: 'O', battery: 'X', repair: '정상', isDeleted: false },
  { id: 'd129', stickyNum: '129', brand: 'SONY', model: 'MZ-E300', color: '화이트', image: '', notes: '', remote: 'X', battery: 'X', repair: '정상', isDeleted: false },
  { id: 'd130', stickyNum: '130', brand: 'SONY', model: 'MZ-E45', color: '화이트', image: '', notes: '그리고병원', remote: 'O', battery: 'X', repair: '입원', isDeleted: false },
  { id: 'd131', stickyNum: '131', brand: 'KENWOOD', model: 'DMC-K9R', color: '화이트', image: '', notes: '', remote: 'X', battery: 'X', repair: '정상', isDeleted: false },
  { id: 'd132', stickyNum: '132', brand: 'KENWOOD', model: 'DMC-J3', color: '화이트', image: '', notes: '', remote: 'O', battery: 'X', repair: '정상', isDeleted: false },
  { id: 'd133', stickyNum: '133', brand: 'SONY', model: 'MZ-F40', color: '화이트', image: '', notes: '라디오 국내주파수 잡힘', remote: 'X', battery: 'X', repair: '정상', isDeleted: false },
  { id: 'd134', stickyNum: '134', brand: 'SONY', model: 'MZ-R37', color: '화이트', image: '', notes: '리모컨 수리완료', remote: 'O', battery: 'X', repair: '퇴원', isDeleted: false },
  { id: 'd135', stickyNum: '135', brand: 'SONY', model: 'MZ-B10', color: '화이트', image: '', notes: '', remote: 'X', battery: 'X', repair: '정상', isDeleted: false },
  { id: 'd136', stickyNum: '136', brand: 'JVC', model: 'XM-R70', color: '화이트', image: '', notes: '', remote: 'O', battery: 'X', repair: '정상', isDeleted: false },
  { id: 'd137', stickyNum: '137', brand: 'SONY', model: 'MZ-E3', color: '화이트', image: '', notes: '', remote: 'X', battery: 'X', repair: '정상', isDeleted: false },
  { id: 'd138', stickyNum: '138', brand: 'SHARP', model: 'MD-MT290H', color: '화이트', image: '', notes: 'A급미디어만 됨, 로딩느림', remote: 'X', battery: 'X', repair: '정상', isDeleted: false },
  { id: 'd139', stickyNum: '139', brand: 'SONY', model: 'MZ-N420D', color: '화이트', image: '', notes: '녹음안됨, 엘릭병원 출신', remote: 'X', battery: 'X', repair: '퇴원', isDeleted: false },
  { id: 'd140', stickyNum: '140', brand: 'PANASONIC', model: 'SJ-SW90MD', color: '화이트', image: '', notes: '', remote: 'X', battery: 'X', repair: '정상', isDeleted: false },
  { id: 'd141', stickyNum: '141', brand: 'SHARP', model: 'MD-SS311-S', color: '화이트', image: '', notes: '', remote: 'O', battery: 'X', repair: '정상', isDeleted: false },
  { id: 'd142', stickyNum: '142', brand: 'PANASONIC', model: 'SJ-MJ19', color: '화이트', image: '', notes: '보밥만작동', remote: 'O', battery: 'O', repair: '정상', isDeleted: false },
  { id: 'd143', stickyNum: '143', brand: 'SONY', model: 'MZ-DN430', color: '화이트', image: '', notes: '작동은 잘 되는데 로딩이 느림?', remote: 'X', battery: 'X', repair: '정상', isDeleted: false },
  { id: 'd144', stickyNum: '144', brand: 'JVC', model: 'XM-PX3', color: '화이트', image: '', notes: '재생중 끊기는 느낌', remote: 'O', battery: 'X', repair: '정상', isDeleted: false },
  { id: 'd145', stickyNum: '145', brand: 'SONY', model: 'MZ-E2', color: '화이트', image: '', notes: '전용보밥', remote: 'X', battery: 'O', repair: '정상', isDeleted: false },
  { id: 'd146', stickyNum: '146', brand: 'SHARP', model: 'MD-ST600-P', color: '화이트', image: '', notes: '', remote: 'O', battery: 'X', repair: '정상', isDeleted: false },
  { id: 'd147', stickyNum: '147', brand: 'PIONEER', model: 'PMD-R55', color: '화이트', image: '', notes: '엘릭병원출신', remote: 'X', battery: 'X', repair: '퇴원', isDeleted: false },
  { id: 'd148', stickyNum: '148', brand: 'KENWOOD', model: 'DMC-F5R', color: '화이트', image: '', notes: '', remote: 'X', battery: 'X', repair: '정상', isDeleted: false },
  { id: 'd149', stickyNum: '149', brand: 'SONY', model: 'MZ-R55', color: '화이트', image: '', notes: '', remote: 'X', battery: 'O', repair: '정상', isDeleted: false },
  { id: 'd150', stickyNum: '150', brand: 'SONY', model: 'MZ-E2', color: '화이트', image: '', notes: '전용보밥, 미품, 이어폰, USB-C 전용배터리', remote: 'O', battery: 'O', repair: '정상', isDeleted: false },
  { id: 'd151', stickyNum: '151', brand: 'SONY', model: 'MZ-R5ST', color: '화이트', image: '', notes: '', remote: 'X', battery: 'X', repair: '정상', isDeleted: false },
  { id: 'd152', stickyNum: '152', brand: 'SONY', model: 'MZ-E909', color: '화이트', image: '', notes: '미품', remote: 'X', battery: 'O', repair: '정상', isDeleted: false },
  { id: 'd153', stickyNum: '153', brand: 'SONY', model: 'MZ-B100', color: '화이트', image: '', notes: '미품', remote: 'O', battery: 'X', repair: '정상', isDeleted: false },
  { id: 'd154', stickyNum: '154', brand: 'SONY', model: 'MZ-E44', color: '화이트', image: '', notes: '', remote: 'O', battery: 'X', repair: '정상', isDeleted: false },
  { id: 'd155', stickyNum: '155', brand: 'SONY', model: 'MZ-B50', color: '화이트', image: '', notes: '미품', remote: 'X', battery: 'X', repair: '정상', isDeleted: false },
  { id: 'd156', stickyNum: '156', brand: 'SONY', model: 'MZ-E40', color: '화이트', image: '', notes: '전용케이스', remote: 'X', battery: 'X', repair: '정상', isDeleted: false },
  { id: 'd157', stickyNum: '157', brand: 'KENWOOD', model: 'DMC-E7R', color: '화이트', image: '', notes: '배터리 걸쇄 부러짐', remote: 'X', battery: 'X', repair: '정상', isDeleted: false },
  { id: 'd158', stickyNum: '158', brand: 'SONY', model: 'MZ-E7W', color: '화이트', image: '', notes: '시계리모컨 작동 안해봄', remote: 'O', battery: 'X', repair: '정상', isDeleted: false },
  { id: 'd159', stickyNum: '159', brand: 'SONY', model: 'MZ-S1', color: '화이트', image: '', notes: '조용 칼작동', remote: 'X', battery: 'X', repair: '정상', isDeleted: false },
  { id: 'd160', stickyNum: '160', brand: 'SONY', model: 'MZ-1', color: '화이트', image: '', notes: '', remote: 'X', battery: 'X', repair: '정상', isDeleted: false },
  { id: 'd161', stickyNum: '161', brand: 'SONY', model: 'MZ-2P', color: '화이트', image: '', notes: '', remote: 'X', battery: 'X', repair: '정상', isDeleted: false },
  { id: 'd162', stickyNum: '162', brand: 'SHARP', model: 'MD-ST501-W', color: '화이트', image: '', notes: '기어자가수리 윤활필요', remote: 'O', battery: 'X', repair: '자가수리', isDeleted: false },
  { id: 'd163', stickyNum: '163', brand: 'SONY', model: 'MZ-E80', color: '화이트', image: '', notes: '', remote: 'O', battery: 'O', repair: '정상', isDeleted: false },
  { id: 'd164', stickyNum: '164', brand: 'VICTOR', model: 'XM-PX55', color: '화이트', image: '', notes: '엘릭병원', remote: 'O', battery: 'O', repair: '입원', isDeleted: false },
  { id: 'd165', stickyNum: '165', brand: 'SONY', model: 'MZ-NF610', color: '화이트', image: '', notes: '라디오리모컨 엘릭병원', remote: 'O', battery: 'X', repair: '입원', isDeleted: false },
  { id: 'd166', stickyNum: '166', brand: 'PANASONIC', model: 'SJ-MR100', color: '화이트', image: '', notes: '엘릭병원', remote: 'X', battery: 'X', repair: '입원', isDeleted: false },
  { id: 'd167', stickyNum: '167', brand: 'PANASONIC', model: 'SJ-MJ35', color: '화이트', image: '', notes: '엘릭병원', remote: 'O', battery: 'O', repair: '입원', isDeleted: false },
  { id: 'd168', stickyNum: '168', brand: 'SHARP', model: 'MD-ST50', color: '화이트', image: '', notes: '엘릭병원', remote: 'X', battery: 'X', repair: '입원', isDeleted: false },
  { id: 'd169', stickyNum: '169', brand: 'SONY', model: 'MZ-S1', color: '화이트', image: '', notes: 'A급미디어만 됨 N1, N910, 920픽업 구하기, 엘릭병원', remote: 'X', battery: 'X', repair: '입원', isDeleted: false },
  { id: 'd170', stickyNum: '170', brand: 'PANASONIC', model: 'SJ-MR100', color: '화이트', image: '', notes: '시스템에러, 엘릭병원', remote: 'X', battery: 'X', repair: '입원', isDeleted: false },
  { id: 'd171', stickyNum: '171', brand: 'SHARP', model: 'MD-DS30-P', color: '화이트', image: '', notes: '엘릭병원', remote: 'X', battery: 'X', repair: '입원', isDeleted: false },
  { id: 'd172', stickyNum: '172', brand: 'SONY', model: 'MZ-R3', color: '화이트', image: '', notes: '보밥에 LIP-12전지사용', remote: 'X', battery: 'O', repair: '정상', isDeleted: false },
  { id: 'd173', stickyNum: '173', brand: 'SONY', model: 'MZ-RH10', color: '화이트', image: '', notes: '액정수리완료, 회사대기조', remote: 'O', battery: 'X', repair: '정상', isDeleted: false }
];

// --- [안전 가동 루틴] ---
let localData = localStorage.getItem('md_devices');
let needReset = false;
try {
  let p = JSON.parse(localData);
  if (!Array.isArray(p) || p.length < 170) needReset = true;
} catch(e) { needReset = true; }

if (needReset) {
  localStorage.setItem('md_devices', JSON.stringify(defaultDevices));
  localData = JSON.stringify(defaultDevices);
}

let devices = JSON.parse(localData);
let editTargetId = null; 
let currentImageUrl = ''; 
let emptyRowSlotIndex = null; 

const tableBody = document.getElementById('device-table-body');
const modal = document.getElementById('device-modal');
const modalTitle = document.getElementById('modal-title');
const deviceForm = document.getElementById('device-form');
const searchInput = document.getElementById('search-input');
const brandFilter = document.getElementById('brand-filter');
const remoteFilter = document.getElementById('remote-filter');
const batteryFilter = document.getElementById('battery-filter');
const repairFilter = document.getElementById('repair-filter'); 
const colorFilter = document.getElementById('color-filter');
const imageUrlInput = document.getElementById('form-image-url');
const imagePreview = document.getElementById('image-preview');
const previewContainer = document.getElementById('image-preview-container');
const colorSelect = document.getElementById('form-color-select');
const colorCustomInput = document.getElementById('form-color-custom');
const colorIcon = document.getElementById('form-color-icon');
const removeImageBtn = document.getElementById('remove-image-btn');
const saveButton = document.querySelector('.btn-save');
const viewerModal = document.getElementById('image-viewer-modal');
const viewerLargeImg = document.getElementById('viewer-large-img');
const viewerCloseBtn = document.getElementById('viewer-close-btn');
const openModalBtn = document.getElementById('open-modal-btn');
const closeModalBtn = document.getElementById('close-modal-btn');
const importCsvBtn = document.getElementById('import-csv-btn');
const csvFileInput = document.getElementById('csv-file-input');
const downloadImageBtn = document.getElementById('download-image-btn');
const downloadExcelBtn = document.getElementById('download-excel-btn');
const titleButton = document.querySelector('.logo-title');

function updateModalColorIcon() {
  if (colorSelect && colorIcon) {
    const s = colorSelect.value;
    colorIcon.style.backgroundColor = (s === 'etc') ? '#a1a1aa' : (colorMap[s] || '#ffffff');
  }
}

if (colorSelect) {
  colorSelect.onchange = () => {
    updateModalColorIcon();
    if (colorCustomInput) {
      colorCustomInput.style.display = (colorSelect.value === 'etc') ? 'block' : 'none';
      colorCustomInput.required = (colorSelect.value === 'etc');
    }
  };
}

if (imageUrlInput) {
  imageUrlInput.addEventListener('input', (e) => {
    const url = e.target.value.trim();
    if (url) {
      imagePreview.src = url;
      previewContainer.style.display = 'flex';
      currentImageUrl = url;
    } else {
      clearPreview();
    }
  });
  
  if (imagePreview) {
    imagePreview.onerror = () => { 
      if (imageUrlInput.value.trim() !== '') {
        console.warn('이미지를 불러올 수 없습니다:', imageUrlInput.value); 
      }
      imagePreview.src = DEFAULT_IMAGE;
    };
  }
}

function clearPreview() {
  if (imagePreview) imagePreview.src = '';
  if (previewContainer) previewContainer.style.display = 'none';
  if (imageUrlInput) imageUrlInput.value = '';
  currentImageUrl = '';
}

if (removeImageBtn) removeImageBtn.onclick = (e) => {
  e.stopPropagation();
  clearPreview();
};

if (modal) {
  modal.onclick = (e) => {
    if (e.target === modal) closeModal();
  };
}

function populateColorFilter() {
  if (!colorFilter) return;
  
  Object.keys(colorMap).forEach(colorName => {
    const option = document.createElement('option');
    option.value = colorName;
    option.textContent = colorName;
    colorFilter.appendChild(option);
  });

  const etcOption = document.createElement('option');
  etcOption.value = 'ETC_CUSTOM';
  etcOption.textContent = '기타';
  colorFilter.appendChild(etcOption);
}

function getFilteredDevices() {
  const s = searchInput.value.toLowerCase().trim();
  return devices.map((item, index) => ({ ...item, originalIndex: index })).filter(item => {
    if (item.isDeleted) return (s === '' && brandFilter.value === '' && remoteFilter.value === '' && batteryFilter.value === '' && repairFilter.value === '' && colorFilter.value === '');
    const colorF = colorFilter.value;
    const colorCondition = colorF === '' || (colorF === 'ETC_CUSTOM' && item.color.startsWith('기타(')) || item.color === colorF;
    const m = (item.model.toLowerCase().includes(s) || (item.notes && item.notes.toLowerCase().includes(s)) || (item.repair && item.repair.includes(s)) || (item.stickyNum && item.stickyNum.toString().includes(s)));
    return m && (brandFilter.value === '' || item.brand === brandFilter.value) && (remoteFilter.value === '' || item.remote === remoteFilter.value) && (batteryFilter.value === '' || item.battery === batteryFilter.value) && (repairFilter.value === '' || item.repair === repairFilter.value) && colorCondition;
  });
}

function renderTable() {
  if (!tableBody) return;
  tableBody.innerHTML = '';
  getFilteredDevices().forEach((item, index) => {
    const tr = document.createElement('tr');
    tr.setAttribute('data-id', item.id);
    if (item.isDeleted) {
      tr.className = 'empty-row';
      tr.innerHTML = `<td colspan="11" class="col-empty-msg">[삭제된 기기 공간 / 클릭하여 기기 채우기]</td>`;
      tr.onclick = () => openAddModalAtSlot(item.originalIndex);
    } else {
      const repairClass = {'입원':'rep-hospital', '자가수리':'rep-self', '퇴원':'rep-done'}[item.repair] || 'rep-normal';
      const displayText = (item.repair === '입원') ? '엘릭 병원 수리중' : item.repair;
      
      let notesDisplay = item.notes || '-';
      if (item.notes && item.notes.includes('확인')) {
        notesDisplay = item.notes.replace(/확인/g, '<span style="color: #ef4444; font-weight: bold; background-color: rgba(239, 68, 68, 0.2); padding: 2px 4px; border-radius: 4px;">확인</span>');
        tr.style.backgroundColor = 'rgba(239, 68, 68, 0.15)';
      }

      const imgFallback = `onerror="this.onerror=null; this.src='${DEFAULT_IMAGE}'; this.classList.remove('clickable-thumb');"`;
      tr.innerHTML = `
        <td class="col-drag" draggable="true">☰</td>
        <td class="col-num">${index + 1}</td>
        <td class="col-sticky-num">${item.stickyNum || '-'}</td>
        <td class="col-brand">${item.brand}</td>
        <td class="col-model"><div class="model-wrapper"><span class="color-badge" style="background-color:${colorMap[item.color] || '#ffffff'}"></span>${item.model}</div></td>
        <td class="col-thumb"><img src="${item.image || DEFAULT_IMAGE}" ${imgFallback} class="device-thumb ${item.image ? 'clickable-thumb' : ''}" referrerpolicy="no-referrer"></td>
        <td class="col-notes">${notesDisplay}</td>
        <td><span class="badge ${item.remote === 'O' ? 'yes' : 'no'}">${item.remote}</span></td>
        <td><span class="badge ${item.battery === 'O' ? 'yes' : 'no'}">${item.battery}</span></td>
        <td class="col-repair"><span class="badge ${repairClass}">${displayText || '정상'}</span></td>
        <td><button class="btn-delete" data-id="${item.id}" title="기기 삭제">✕</button></td>
      `;
      tr.onclick = (e) => !e.target.classList.contains('btn-delete') && openEditModal(item.id);
      
      // 확대 클릭 이벤트 (이미지가 존재하고, 깨지지 않았을 때만 작동)
      const thumb = tr.querySelector('.device-thumb');
      if (thumb) {
        thumb.onclick = (e) => { 
          if (thumb.classList.contains('clickable-thumb') && item.image) {
            e.stopPropagation(); 
            viewerLargeImg.src = item.image; 
            viewerModal.style.display = 'flex'; 
          } 
        };
      }
      
      bindDragEvents(tr.querySelector('.col-drag'), tr);
      attachRowActions(tr, item);
    }
    tableBody.appendChild(tr);
  });
  updateSummary();
  updateActiveCardHighlight();
}

function updateSummary() {
  const active = devices.filter(d => !d.isDeleted);
  document.getElementById('total-count').innerText = `${active.length} 대`;
  ['SONY', 'AIWA', 'SHARP', 'PANASONIC', 'KENWOOD', 'VICTOR', 'PIONEER', 'JVC', 'ONKYO', 'ETC'].forEach(brand => {
    const count = active.filter(d => d.brand === brand).length;
    const el = document.getElementById(`${brand.toLowerCase()}-count`);
    if (el) el.innerText = `${count} 대`;
    const cardEl = document.getElementById(`card-${brand}`);
    if (cardEl) cardEl.style.display = count === 0 ? 'none' : 'flex';
  });
}

function updateActiveCardHighlight() {
  const s = brandFilter.value || 'TOTAL';
  document.querySelectorAll('.summary-card').forEach(c => {
    c.style.borderColor = 'var(--border-color)';
    c.classList.remove('active');
  });
  const active = document.getElementById(`card-${s}`);
  if (active) {
    active.style.borderColor = 'var(--primary-color)';
    active.classList.add('active');
  }
}

function bindCardClickEvents() {
  ['TOTAL', 'SONY', 'AIWA', 'SHARP', 'PANASONIC', 'KENWOOD', 'VICTOR', 'PIONEER', 'JVC', 'ONKYO', 'ETC'].forEach(b => {
    const el = document.getElementById(`card-${b}`);
    if (el) el.onclick = () => { brandFilter.value = (b === 'TOTAL') ? '' : b; renderTable(); };
  });
}

function resetFilters() {
  if (searchInput) searchInput.value = '';
  if (brandFilter) brandFilter.value = '';
  if (remoteFilter) remoteFilter.value = '';
  if (batteryFilter) batteryFilter.value = '';
  if (repairFilter) repairFilter.value = '';
  if (colorFilter) colorFilter.value = '';
  renderTable();
}

function saveToStorage() { localStorage.setItem('md_devices', JSON.stringify(devices)); }

function openEditModal(id) {
  const target = devices.find(d => d.id === id);
  if (!target || target.isDeleted) return;
  editTargetId = id; emptyRowSlotIndex = null;
  modalTitle.innerText = `기기 정보 수정 (${target.model})`;
  document.getElementById('form-sticky-num').value = target.stickyNum || '';
  document.getElementById('form-brand').value = target.brand;
  document.getElementById('form-model').value = target.model;
  document.getElementById('form-notes').value = target.notes || '';
  document.getElementById('form-remote').value = target.remote;
  document.getElementById('form-battery').value = target.battery;
  document.getElementById('form-repair').value = target.repair || '정상'; 
  
  if (colorMap[target.color]) {
    colorSelect.value = target.color;
    colorCustomInput.style.display = 'none';
  } else {
    colorSelect.value = 'etc';
    colorCustomInput.style.display = 'block';
    colorCustomInput.value = target.color ? target.color.replace(/^기타\((.*)\)$/, '$1') : '';
  }
  if (saveButton) saveButton.textContent = '저장하기';
  updateModalColorIcon();
  if (target.image) {
    imageUrlInput.value = target.image;
    imagePreview.src = target.image;
    previewContainer.style.display = 'flex';
    currentImageUrl = target.image;
    } else clearPreview();
  modal.style.display = 'flex';
  setTimeout(() => { if (imageUrlInput) imageUrlInput.focus(); }, 100);
}

function bindDragEvents(handleEl, rowEl) {
  if (!handleEl || !rowEl) return;
  handleEl.ondragstart = (e) => { if(rowEl.classList.contains('empty-row')) e.preventDefault(); else { dragSourceEl = rowEl; rowEl.classList.add('dragging'); e.dataTransfer.effectAllowed = 'move'; } };
  rowEl.ondragover = (e) => { e.preventDefault(); const draggingEl = document.querySelector('.dragging'); if (draggingEl && rowEl !== draggingEl) tableBody.insertBefore(draggingEl, (e.clientY - rowEl.getBoundingClientRect().top) / (rowEl.getBoundingClientRect().height) > 0.5 ? rowEl.nextSibling : rowEl); };
  rowEl.ondragend = () => { rowEl.classList.remove('dragging'); reorderActualData(); };
}

function reorderActualData() {
  const currentRows = Array.from(tableBody.querySelectorAll('tr'));
  devices = currentRows.map(row => devices.find(d => d.id === row.getAttribute('data-id'))).filter(Boolean);
  saveToStorage(); renderTable();
}

function openNewModal() {
  editTargetId = null;
  emptyRowSlotIndex = null;
  modalTitle.innerText = '새 기기 등록하기';
  deviceForm.reset();
  currentImageUrl = '';
  if (colorSelect) {
    colorSelect.value = '화이트';
    updateModalColorIcon();
  }
  if (colorCustomInput) {
    colorCustomInput.style.display = 'none';
    colorCustomInput.required = false;
    colorCustomInput.value = '';
  }
  if (saveButton) saveButton.textContent = '등록하기';
    clearPreview();
  modal.style.display = 'flex';
  document.getElementById('form-sticky-num')?.focus();
}

function openAddModalAtSlot(index) {
  editTargetId = null;
  emptyRowSlotIndex = index;
  modalTitle.innerText = '삭제된 기기 공간 채우기';
  deviceForm.reset();
  currentImageUrl = '';
  if (colorSelect) {
    colorSelect.value = '화이트';
    updateModalColorIcon();
  }
  if (colorCustomInput) {
    colorCustomInput.style.display = 'none';
    colorCustomInput.required = false;
    colorCustomInput.value = '';
  }
  if (saveButton) saveButton.textContent = '등록하기';
  clearPreview();
    modal.style.display = 'flex';
  document.getElementById('form-sticky-num')?.focus();
}

function closeModal() {
  modal.style.display = 'none';
  editTargetId = null;
  emptyRowSlotIndex = null;
}

function markDeleted(id) {
  const target = devices.find(d => d.id === id);
  if (!target) return;
  target.isDeleted = true;
  saveToStorage();
  renderTable();
}

function attachRowActions(tr, item) {
  const deleteBtn = tr.querySelector('.btn-delete');
  if (deleteBtn) {
    deleteBtn.onclick = (e) => {
      e.stopPropagation();
      if (confirm('정말로 이 기기를 삭제하시겠습니까?')) {
        markDeleted(item.id);
      }
    };
  }
}

function bindFilterEvents() {
  const inputs = [searchInput, brandFilter, remoteFilter, batteryFilter, repairFilter, colorFilter];
  inputs.forEach(input => {
    if (!input) return;
    const eventName = input === searchInput ? 'input' : 'change';
    input.addEventListener(eventName, renderTable);
  });
}

deviceForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const stickyNum = document.getElementById('form-sticky-num').value.trim();
  const brand = document.getElementById('form-brand').value;
  const model = document.getElementById('form-model').value.trim();
  const notes = document.getElementById('form-notes').value.trim();
  const remote = document.getElementById('form-remote').value;
  const battery = document.getElementById('form-battery').value;
  const repair = document.getElementById('form-repair').value;
  const colorValue = colorSelect.value === 'etc' ? `기타(${colorCustomInput.value.trim() || '기타'})` : colorSelect.value;
  const newDeviceData = {
    id: editTargetId ? editTargetId : `d${Date.now()}`,
    stickyNum: stickyNum,
    brand: brand,
    model: model,
    color: colorValue,
    image: currentImageUrl,
    notes: notes,
    remote: remote,
    battery: battery,
    repair: repair,
    isDeleted: false
  };

  if (editTargetId) {
    const targetIndex = devices.findIndex(d => d.id === editTargetId);
    if (targetIndex !== -1) devices[targetIndex] = { ...devices[targetIndex], ...newDeviceData };
  } else if (emptyRowSlotIndex !== null && devices[emptyRowSlotIndex] && devices[emptyRowSlotIndex].isDeleted) {
    devices[emptyRowSlotIndex] = newDeviceData;
  } else {
    devices.push(newDeviceData);
  }

  saveToStorage();
  renderTable();
  closeModal();
});

function generateCsv() {
  const visibleDevices = devices.filter(d => !d.isDeleted);
  const rows = [
    ['관리번호', '브랜드', '모델', '색상', '특이사항', '리모컨', '보밥', '수리 상태', '사진 링크']
  ];
  visibleDevices.forEach(d => {
    rows.push([
      d.stickyNum || '',
      d.brand || '',
      d.model || '',
      d.color || '',
      d.notes || '',
      d.remote || '',
      d.battery || '',
      d.repair || '',
      d.image || ''
    ]);
  });
  return '\uFEFF' + rows.map(row => row.map(value => `"${String(value).replace(/"/g, '""')}"`).join(',')).join('\r\n');
}

// --- [CSV 데이터 불러오기(복원) 기능] ---
function importCsv(event) {
  const file = event.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = (e) => {
    const content = e.target.result;
    // BOM 제거 및 줄바꿈 기준으로 데이터 분리
    const lines = content.replace(/^\uFEFF/, '').split(/\r?\n/).filter(line => line.trim() !== '');
    if (lines.length < 2) {
      alert('데이터가 없거나 잘못된 형식의 CSV 파일입니다.');
      return;
    }

    // 쉼표 분리 (데이터 내부의 따옴표 및 쉼표 예외 처리)
    const parseCsvLine = (line) => {
      const result = [];
      let current = '', inQuotes = false;
      for (let i = 0; i < line.length; i++) {
        const char = line[i];
        if (char === '"') {
          if (inQuotes && line[i+1] === '"') { current += '"'; i++; } 
          else { inQuotes = !inQuotes; }
        } else if (char === ',' && !inQuotes) {
          result.push(current); current = '';
        } else { current += char; }
      }
      result.push(current);
      return result;
    };

    const newDevices = [];
    for (let i = 1; i < lines.length; i++) {
      const row = parseCsvLine(lines[i]);
      if (row.length < 8) continue; // 열이 부족한 비정상적인 행은 무시
      
      newDevices.push({
        id: `d${Date.now()}_${i}`, // 새로운 고유 ID 부여
        stickyNum: row[0] || '',
        brand: row[1] || 'ETC',
        model: row[2] || '',
        color: row[3] || '화이트',
        notes: row[4] || '',
        remote: row[5] || 'X',
        battery: row[6] || 'X',
        repair: row[7] || '정상',
        image: row[8] || '', // 9번째 열에 저장된 사진 링크 복원
        isDeleted: false
      });
    }

    if (confirm(`총 ${newDevices.length}대의 기기 데이터를 불러오시겠습니까?\n(기존 현재 데이터는 모두 삭제되고 덮어쓰기 됩니다.)`)) {
      devices = newDevices;
      saveToStorage();
      renderTable();
      alert('데이터 복원이 완료되었습니다!');
    }
  };
  reader.readAsText(file, 'utf-8');
  event.target.value = ''; // 동일한 파일 재선택 허용
}

function downloadExcel() {
  const csvContent = generateCsv();
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = `md_inventory_${new Date().toISOString().slice(0,10)}.csv`;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  URL.revokeObjectURL(url);
}

// --- [선택 리스트 이미지 모자이크 다운로드 기능] ---
async function downloadFilteredImages() {
  // 필터링된 항목 중 이미지가 등록된 항목만 추출
  const filtered = getFilteredDevices().filter(d => !d.isDeleted && d.image && d.image.trim() !== '');
  if (filtered.length === 0) {
    alert('현재 필터링된 리스트에 사진이 등록된 기기가 없습니다.');
    return;
  }

  const btn = document.getElementById('download-image-btn');
  const originalText = btn.innerHTML;
  btn.innerHTML = '⏳ 생성 중...';
  btn.disabled = true;

  try {
    const count = filtered.length;
    const cols = 6; // 1줄에 6개 고정
    const rows = Math.ceil(count / cols);

    // 가로 1600px 제한에 맞춰 타일 1개의 크기 계산
    const maxCanvasWidth = 1600;
    const tileSize = Math.floor(maxCanvasWidth / cols); // 약 266px
    const actualCanvasWidth = tileSize * cols; // 픽셀 소수점 방지를 위해 1596px로 딱 떨어지게 보정
    const canvasHeight = rows * tileSize; // 세로는 항목 개수(행)에 비례해서 무한정 길어짐

    const canvas = document.createElement('canvas');
    canvas.width = actualCanvasWidth;
    canvas.height = canvasHeight;
    const ctx = canvas.getContext('2d');
    
    ctx.fillStyle = '#191919';
    ctx.fillRect(0, 0, actualCanvasWidth, canvasHeight);

    // 외부 이미지 로드 시 발생하는 CORS 문제를 최대한 방지하고 안전하게 가져오기 위한 함수
    const loadImage = (src) => {
      return new Promise((resolve) => {
        const img = new Image();
        img.crossOrigin = 'anonymous'; // Canvas 오염 방지를 위한 헤더 요청
        let proxyAttempted = false;

        img.onload = () => resolve(img);
        img.onerror = () => {
          if (!proxyAttempted && src.startsWith('http')) {
            proxyAttempted = true;
            // 보안 정책으로 로드 실패 시, 공용 이미지 프록시(wsrv.nl)를 경유하여 우회 시도
            img.src = `https://wsrv.nl/?url=${encodeURIComponent(src)}`;
            return;
          }
          // 프록시 우회까지 실패한 경우에만 기본 이미지로 대체
          const fallback = new Image();
          fallback.onload = () => resolve(fallback);
          fallback.src = DEFAULT_IMAGE;
        };
        img.src = src;
      });
    };

    const images = await Promise.all(filtered.map(d => loadImage(d.image)));

    images.forEach((img, index) => {
      if (!img) return;
      const col = index % cols;
      const row = Math.floor(index / cols);
      
      // 타일에 꽉 차게 렌더링(object-fit: cover 효과)을 위한 중앙 크롭 계산
      const scale = Math.max(tileSize / img.width, tileSize / img.height);
      const drawWidth = img.width * scale;
      const drawHeight = img.height * scale;
      const x = (tileSize - drawWidth) / 2;
      const y = (tileSize - drawHeight) / 2;
      
      ctx.save();
      ctx.beginPath();
      ctx.rect(col * tileSize, row * tileSize, tileSize, tileSize);
      ctx.clip(); // 타일 영역을 벗어나지 않도록 마스킹
      ctx.translate(col * tileSize, row * tileSize);
      ctx.drawImage(img, x, y, drawWidth, drawHeight);
      ctx.restore();
      
      // 타일 사이의 미세한 경계선 처리
      ctx.strokeStyle = '#2d2d2d';
      ctx.lineWidth = 2;
      ctx.strokeRect(col * tileSize, row * tileSize, tileSize, tileSize);
    });

    canvas.toBlob((blob) => {
      if (!blob) {
        alert('이미지 생성에 실패했습니다. (보안 정책 문제일 수 있습니다)');
        return;
      }
      const url = URL.createObjectURL(blob);
      const anchor = document.createElement('a');
      anchor.href = url;
      anchor.download = `md_collection_${new Date().toISOString().slice(0, 10)}.jpg`;
      document.body.appendChild(anchor);
      anchor.click();
      document.body.removeChild(anchor);
      URL.revokeObjectURL(url);
    }, 'image/jpeg', 0.85); // JPG 포맷 적용 및 85% 화질로 용량 압축

  } catch (err) {
    console.error(err);
    alert('이미지 모아받기 중 오류가 발생했습니다.');
  } finally {
    btn.innerHTML = originalText;
    btn.disabled = false;
  }
}

// 상단 패널 높이에 맞춰 테이블 헤더 고정 위치(offset)를 자동 계산
function updateStickyHeaderHeight() {
  const topWrapper = document.querySelector('.sticky-top-wrapper');
  if (topWrapper) {
    document.documentElement.style.setProperty('--sticky-header-offset', topWrapper.offsetHeight + 'px');
  }
}

if (openModalBtn) openModalBtn.onclick = openNewModal;
if (closeModalBtn) closeModalBtn.onclick = closeModal;
if (importCsvBtn && csvFileInput) {
  importCsvBtn.onclick = () => csvFileInput.click();
  csvFileInput.onchange = importCsv;
}
if (downloadImageBtn) downloadImageBtn.onclick = downloadFilteredImages;
if (downloadExcelBtn) downloadExcelBtn.onclick = downloadExcel;
if (titleButton) titleButton.onclick = resetFilters;
if (viewerCloseBtn) viewerCloseBtn.onclick = () => { viewerModal.style.display = 'none'; };
if (viewerModal) viewerModal.onclick = (e) => { if (e.target === viewerModal) viewerModal.style.display = 'none'; };
window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    if (viewerModal.style.display === 'flex') {
      viewerModal.style.display = 'none';
    } else if (modal.style.display === 'flex') {
      closeModal();
    }
  }
});
window.addEventListener('resize', updateStickyHeaderHeight);

bindCardClickEvents();
bindFilterEvents();
populateColorFilter();
renderTable();
updateStickyHeaderHeight();