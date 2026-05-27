/**
 * [MINIDISC Inventory Management System]
 * 173대 데이터 전수 매핑 및 로컬 스토리지 강제 초기화 엔진 탑재
 */
let dragSourceEl = null; // 드래그 앤 드롭을 위한 전역 변수 추가

const colorMap = {
  '화이트': '#ffffff', '검정': '#1e293b', '실버': '#cbd5e1', 
  '레드': '#ef4444', '오렌지': '#f97316', '블루': '#3b82f6', '그린': '#22c55e'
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
let currentBase64Image = ''; 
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
const fileInput = document.getElementById('form-image');
const imagePreview = document.getElementById('image-preview');
const previewContainer = document.getElementById('image-preview-container');
const dropzone = document.getElementById('image-dropzone');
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

function handleFile(file) {
  if (!file || !file.type.startsWith('image/')) return;
  const reader = new FileReader();
  reader.onload = (e) => {
    if (imagePreview) imagePreview.src = e.target.result;
    if (previewContainer) previewContainer.style.display = 'flex';
    if (dropzone) dropzone.classList.add('has-image');
    currentBase64Image = e.target.result;
  };
  reader.readAsDataURL(file);
}

if (dropzone) {
  dropzone.onclick = (e) => { if(e.target !== fileInput && !e.target.closest('#image-preview-container')) fileInput.click(); };
  dropzone.ondragover = (e) => { e.preventDefault(); dropzone.classList.add('dragover'); };
  dropzone.ondragleave = () => dropzone.classList.remove('dragover');
  dropzone.ondrop = (e) => { e.preventDefault(); dropzone.classList.remove('dragover'); handleFile(e.dataTransfer.files[0]); };
}
if (fileInput) fileInput.onchange = () => handleFile(fileInput.files[0]);

// paste 이벤트 처리 (Ctrl+V) - 모달 안/밖 모두 지원
document.addEventListener('paste', (e) => {
  // 모달이 열려있을 때만 처리
  if (!modal || modal.style.display !== 'flex') return;
  
  const items = e.clipboardData?.items;
  if (!items) return;
  
  for (let i = 0; i < items.length; i++) {
    const item = items[i];
    // 이미지인 경우 처리
    if (item.type.startsWith('image/')) {
      e.preventDefault();
      const file = item.getAsFile();
      if (file) {
        handleFile(file);
      } else {
        // getAsFile() 실패 시 대체 방법: clipboard data로부터 blob 생성
        const blob = e.clipboardData?.files?.[i];
        if (blob) handleFile(blob);
      }
      break;
    }
  }
});

// dropzone 자체에도 paste 이벤트 처리 (포커스 상태에서)
if (dropzone) {
  dropzone.setAttribute('tabindex', '0');
  dropzone.style.outline = 'none';
  dropzone.addEventListener('paste', (e) => {
    if (!modal || modal.style.display !== 'flex') return;
    e.preventDefault();
    e.stopPropagation();
    const items = e.clipboardData?.items;
    if (!items) return;
    for (let i = 0; i < items.length; i++) {
      if (items[i].type.startsWith('image/')) {
        const file = items[i].getAsFile();
        if (file) { handleFile(file); break; }
      }
    }
  });
}

function clearPreview() {
  if (imagePreview) imagePreview.src = '';
  if (previewContainer) previewContainer.style.display = 'none';
  if (dropzone) dropzone.classList.remove('has-image');
  if (fileInput) fileInput.value = '';
  currentBase64Image = '';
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

function getFilteredDevices() {
  const s = searchInput.value.toLowerCase().trim();
  return devices.map((item, index) => ({ ...item, originalIndex: index })).filter(item => {
    if (item.isDeleted) return (s === '' && brandFilter.value === '' && remoteFilter.value === '' && batteryFilter.value === '' && repairFilter.value === '' && colorFilter.value === '');
    const m = (item.model.toLowerCase().includes(s) || (item.notes && item.notes.toLowerCase().includes(s)) || (item.repair && item.repair.includes(s)) || (item.stickyNum && item.stickyNum.toString().includes(s)));
    return m && (brandFilter.value === '' || item.brand === brandFilter.value) && (remoteFilter.value === '' || item.remote === remoteFilter.value) && (batteryFilter.value === '' || item.battery === batteryFilter.value) && (repairFilter.value === '' || item.repair === repairFilter.value) && (colorFilter.value === '' || (colorFilter.value === 'Y' ? item.color !== '화이트' : item.color === '화이트'));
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
      tr.innerHTML = `
        <td class="col-drag" draggable="true">☰</td>
        <td class="col-num">${index + 1}</td>
        <td class="col-sticky-num">${item.stickyNum || '-'}</td>
        <td class="col-brand">${item.brand}</td>
        <td class="col-model"><div class="model-wrapper"><span class="color-badge" style="background-color:${colorMap[item.color] || '#ffffff'}"></span>${item.model}</div></td>
        <td class="col-thumb"><img src="${item.image || 'https://via.placeholder.com/60'}" class="device-thumb clickable-thumb"></td>
        <td class="col-notes">${item.notes || '-'}</td>
        <td><span class="badge ${item.remote === 'O' ? 'yes' : 'no'}">${item.remote}</span></td>
        <td><span class="badge ${item.battery === 'O' ? 'yes' : 'no'}">${item.battery}</span></td>
        <td class="col-repair"><span class="badge ${repairClass}">${displayText || '정상'}</span></td>
        <td><button class="btn-delete" data-id="${item.id}">삭제</button></td>
      `;
      tr.onclick = (e) => !e.target.classList.contains('btn-delete') && openEditModal(item.id);
      tr.querySelector('.clickable-thumb').onclick = (e) => { e.stopPropagation(); if(item.image){ viewerLargeImg.src = item.image; viewerModal.style.display = 'flex'; } };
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
  document.querySelectorAll('.summary-card').forEach(c => c.style.borderColor = 'var(--border-color)');
  const active = document.getElementById(`card-${s}`);
  if (active) active.style.borderColor = 'var(--primary-color)';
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
    imagePreview.src = target.image;
    previewContainer.style.display = 'flex';
    dropzone.classList.add('has-image');
    currentBase64Image = target.image;
    } else clearPreview();
  modal.style.display = 'flex';
  // dropzone에 포커스를 주어 Ctrl+V 붙여넣기 가능하도록
  setTimeout(() => { if (dropzone) dropzone.focus(); }, 100);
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
  currentBase64Image = '';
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
  // dropzone에 포커스 주어 Ctrl+V 붙여넣기 가능하도록
  setTimeout(() => { if (dropzone) dropzone.focus(); }, 100);
}

function openAddModalAtSlot(index) {
  editTargetId = null;
  emptyRowSlotIndex = index;
  modalTitle.innerText = '삭제된 기기 공간 채우기';
  deviceForm.reset();
  currentBase64Image = '';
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
  // dropzone에 포커스 주어 Ctrl+V 붙여넣기 가능하도록
  setTimeout(() => { if (dropzone) dropzone.focus(); }, 100);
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
    image: currentBase64Image,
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
    ['관리번호', '브랜드', '모델', '색상', '특이사항', '리모컨', '보밥', '수리 상태']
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
      d.repair || ''
    ]);
  });
  return '\uFEFF' + rows.map(row => row.map(value => `"${String(value).replace(/"/g, '""')}"`).join(',')).join('\r\n');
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

if (openModalBtn) openModalBtn.onclick = openNewModal;
if (closeModalBtn) closeModalBtn.onclick = closeModal;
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

bindCardClickEvents();
bindFilterEvents();
renderTable();