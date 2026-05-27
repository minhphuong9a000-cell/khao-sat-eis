// Khởi tạo jsPsych
const jsPsych = initJsPsych();
const timeline = [];

// ==========================================
// 0. TRANG MỞ ĐẦU (CONSENT FORM) CÓ ẢNH BÌA
// ==========================================
const phan_Consent = {
    type: jsPsychSurveyMultiChoice,
    preamble: `
        <div style="text-align: left; max-width: 600px; margin: 0 auto;">
            <img src="tt.jpg" 
                 alt="Dữ liệu số và môi trường số" 
                 style="width: 100%; height: auto; border-radius: 8px; margin-bottom: 20px; box-shadow: 0 4px 8px rgba(0,0,0,0.1);">
            <h1 style="font-size: 28px; color: #333; margin-bottom: 20px;">THÍ NGHIỆM MÔI TRƯỜNG DỮ LIỆU SỐ</h1>
            <p style="font-size: 16px; line-height: 1.6; color: #444;">- Nghiên cứu này tìm hiểu hành vi dữ liệu số và nhận thức môi trường.</p>
            <p style="font-size: 16px; line-height: 1.6; color: #444;">- Bạn sẽ nhận được phản hồi điểm tác động môi trường dựa trên thông tin đã cung cấp.</p>
            <p style="font-size: 16px; line-height: 1.6; color: #444;">- Thông tin thu thập chỉ phục vụ mục đích nghiên cứu.</p>
        </div>
    `,
    questions: [
        { 
            prompt: "<b>Xác nhận:</b>", 
            name: 'consent', 
            options: ['Tôi đồng ý tham gia nghiên cứu'], 
            required: true 
        }
    ],
    button_label: 'Bắt đầu'
};
timeline.push(phan_Consent);

// ==========================================
// 1. PHẦN A - ĐO HÀNH VI DỮ LIỆU SỐ
// ==========================================
const phan_A = {
    type: jsPsychSurveyMultiChoice,
    preamble: `
        <div style="max-width: 700px; margin: 0 auto; text-align: left;">
            <h2 style="text-align: center;">PHẦN A. ĐO HÀNH VI DỮ LIỆU SỐ</h2>
            <div style="background-color: #f9f9f9; padding: 20px; border-radius: 8px; margin-bottom: 25px; border-left: 5px solid #5bc0de;">
                <p style="margin-top: 0;"><b>Phần này nhằm tìm hiểu thói quen sử dụng và lưu trữ dữ liệu số.</b></p>
                <p>Dữ liệu số có thể bao gồm:<br>
                - ảnh<br>
                - video<br>
                - email<br>
                - tài liệu học tập<br>
                - tệp tải xuống<br>
                - dữ liệu lưu trên điện thoại, máy tính hoặc nền tảng trực tuyến</p>
                <p style="margin-bottom: 0;"><b>Lưu ý: Bạn không cần chính xác tuyệt đối. Vui lòng chọn phương án gần đúng nhất.</b></p>
            </div>
        </div>
    `,
    questions: [
        { prompt: "<b>A1. Dung lượng lưu trữ dữ liệu trên thiết bị bạn đang sử dụng khoảng bao nhiêu?</b><br><i style='color: #666; font-weight: normal;'>(Ví dụ: mở Cài đặt &rarr; Bộ nhớ &rarr; Đã sử dụng)</i>", name: 'storage', options: ['Dưới 32 GB', 'Từ 32 đến dưới 64 GB', 'Từ 64 đến dưới 128 GB', 'Từ 128 đến dưới 256 GB', 'Từ 256 GB trở lên'], required: true },
        { prompt: "<b>A2. Kho ảnh và video đang lưu của bạn hiện ở mức nào?</b><br><i style='color: #666; font-weight: normal;'>(Ví dụ: Xem trong ứng dụng Ảnh/Gallery)</i>", name: 'photos', options: ['Dưới 1000', 'Từ 1000 đến dưới 3000', 'Từ 3000 đến dưới 8000', 'Từ 8000 trở lên'], required: true },
        { prompt: "<b>A3. Trong 30 ngày gần đây, bạn đã xóa dữ liệu số bao nhiêu lần?</b><br><i style='color: #666; font-weight: normal;'>(Ví dụ: Xóa ảnh, video, thư mục tải xuống, email, tệp cũ)</i>", name: 'cleaning', options: ['Không lần nào', 'Từ 1 đến 2 lần', 'Từ 3 đến 5 lần', 'Trên 5 lần'], required: true },
        { prompt: "<b>A4. Bạn đang sử dụng lưu trữ trực tuyến ở mức nào?</b><br><i style='color: #666; font-weight: normal;'>(Ví dụ: Google Drive, iCloud, OneDrive, Dropbox)</i>", name: 'cloud', options: ['Dưới 10 GB', 'Từ 10 đến dưới 30 GB', 'Từ 30 đến dưới 100 GB', 'Từ 100 GB trở lên'], required: true },
        { prompt: "<b>A5. Tổng số email hiện còn lưu</b><br><i style='color: #666; font-weight: normal;'>(Ví dụ: Xem trong hộp thư Gmail, Outlook, Yahoo...)</i>", name: 'email', options: ['Dưới 100', 'Từ 100 đến dưới 500', 'Từ 500 đến dưới 2000', 'Trên 2000'], required: true },
        { prompt: "<b>A6. Tỷ lệ dữ liệu hiện không còn sử dụng</b><br><i style='color: #666; font-weight: normal;'>(Ví dụ: Các ứng dụng không dùng, tài liệu học tập cũ, tệp rác...)</i>", name: 'unused', options: ['Gần như không có', 'Dưới 25%', 'Khoảng 25 đến 50%', 'Trên 50%'], required: true }
    ],
    button_label: 'Hoàn thành Phần A'
};
timeline.push(phan_A);

// ==========================================
// 2. PHẦN B, C, D - TÍNH TOÁN VÀ FEEDBACK
// ==========================================
const phan_Feedback = {
    type: jsPsychHtmlButtonResponse,
    stimulus: function() {
        let answers = jsPsych.data.get().last(1).values()[0].response;
        
        let getScore4 = (val) => { return val.includes('Dưới') || val.includes('Không') || val.includes('Gần như') ? 0 : val.includes('đến dưới') || val.includes('Từ 1 đến 2') || val.includes('Dưới 25%') ? 33.3 : val.includes('Khoảng') || val.includes('Từ 3 đến 5') ? 66.7 : 100; };
        let getScore5 = (val) => { return val.includes('Dưới 32') ? 0 : val.includes('32 đến dưới 64') ? 25 : val.includes('64 đến dưới 128') ? 50 : val.includes('128 đến dưới 256') ? 75 : 100; };

        let st = getScore5(answers.storage);
        let ph = getScore4(answers.photos);
        let cl = 100 - getScore4(answers.cleaning); 
        let cl_oud = getScore4(answers.cloud);
        let em = getScore4(answers.email);
        let un = getScore4(answers.unused);

        let EIS = Math.round((st + ph + cl + cl_oud + em + un) / 6);

        let factors = [
            { name: "Dung lượng lưu trữ trên thiết bị", score: st },
            { name: "Số lượng ảnh và video", score: ph },
            { name: "Tần suất dọn dẹp dữ liệu thấp", score: cl },
            { name: "Dung lượng lưu trữ trực tuyến (Cloud)", score: cl_oud },
            { name: "Số lượng Email lưu trữ", score: em },
            { name: "Tỷ lệ dữ liệu thừa (không sử dụng)", score: un }
        ];
        let maxScore = Math.max(...factors.map(f => f.score));
        let topFactor = factors.find(f => f.score === maxScore).name;

        let level = "", percentile = "";
        if (EIS <= 20) { level = "Tương đối thấp"; percentile = "thấp hơn khoảng 70% người dùng"; }
        else if (EIS <= 40) { level = "Tương đối thấp đến trung bình"; percentile = "thấp hơn khoảng 50%"; }
        else if (EIS <= 60) { level = "Trung bình"; percentile = "tương đương mức trung bình"; }
        else if (EIS <= 80) { level = "Trung bình đến cao"; percentile = "cao hơn khoảng 70%"; }
        else { level = "Tương đối cao"; percentile = "cao hơn khoảng 90%"; }

        let group = Math.random() < 0.5 ? 'A' : 'B';
        
        jsPsych.data.addProperties({ EIS_Score: EIS, EIS_Level: level, Group: group, Top_Factor: topFactor });

        let html = `<h2>KẾT QUẢ PHẢN HỒI</h2>`;
        html += `<p style="font-size: 18px;">Điểm tác động môi trường số của bạn: <b style="color: #d9534f; font-size: 24px;">${EIS}/100</b></p>`;
        html += `<p style="font-size: 18px;">Mức đánh giá: <b>${level}</b></p>`;
        html += `<p style="font-size: 18px;">Yếu tố ảnh hưởng nổi bật: <b>${topFactor}</b></p>`;
        
        if (group === 'B') {
            html += `<p style="font-size: 18px; padding: 10px; background-color: #f9f9f9; border-left: 4px solid #0275d8; margin-top: 20px;">So với người tham gia trước: <b>${percentile}</b></p>`;
        }
        return html;
    },
    choices: ['Tiếp tục']
};
timeline.push(phan_Feedback);

// ==========================================
// 3. CÁC THANG ĐO LIKERT (PHẦN E, F, G, H, I)
// ==========================================
const scale_7 = [
    "1<br>Hoàn toàn<br>không đồng ý", 
    "2<br>Không<br>đồng ý", 
    "3<br>Hơi<br>không đồng ý", 
    "4<br>Trung lập", 
    "5<br>Hơi<br>đồng ý", 
    "6<br>Đồng ý", 
    "7<br>Hoàn toàn<br>đồng ý"
];

const phan_E = {
    type: jsPsychSurveyLikert,
    preamble: `<h2 style="text-align: center;">PHẦN E. ĐÁNH GIÁ PHẢN HỒI</h2>`,
    questions: [
        { prompt: "<b>MC1. Tôi hiểu kết quả phản hồi vừa rồi.</b>", name: 'MC1', labels: scale_7, required: true },
        { prompt: "<b>MC2. Tôi chú ý đến thông tin được hiển thị.</b>", name: 'MC2', labels: scale_7, required: true },
        { prompt: "<b>MC3. Tôi nhận thấy kết quả phản hồi có liên quan đến bản thân.</b>", name: 'MC3', labels: scale_7, required: true }
    ],
    button_label: 'Tiếp tục'
};
timeline.push(phan_E);

const phan_F = {
    type: jsPsychSurveyLikert,
    preamble: `<h2 style="text-align: center;">PHẦN F. NHẬN THỨC MÔI TRƯỜNG</h2>`,
    questions: [
        { prompt: "<b>AC1. Sau khi xem kết quả vừa rồi, tôi nhận thấy hành vi dữ liệu số của bản thân có thể tạo ra tác động môi trường.</b>", name: 'AC1', labels: scale_7, required: true },
        { prompt: "<b>AC2. Sau khi xem kết quả vừa rồi, tôi nhận thức rõ hơn rằng việc duy trì dữ liệu số không cần thiết vẫn tiêu tốn tài nguyên.</b>", name: 'AC2', labels: scale_7, required: true },
        { prompt: "<b>AC3. Sau khi xem kết quả vừa rồi, tôi nhận thấy việc thay đổi cách quản lý dữ liệu số có thể góp phần giảm tác động môi trường.</b>", name: 'AC3', labels: scale_7, required: true }
    ],
    button_label: 'Tiếp tục'
};
timeline.push(phan_F);

const phan_G = {
    type: jsPsychSurveyLikert,
    preamble: `<h2 style="text-align: center;">PHẦN G. CẢM XÚC CÁ NHÂN</h2>`,
    questions: [
        { prompt: "<b>EMO1. Sau khi xem kết quả vừa rồi, tôi cảm thấy lo ngại hơn về tác động môi trường từ hành vi dữ liệu số của mình.</b>", name: 'EMO1', labels: scale_7, required: true },
        { prompt: "<b>EMO2. Sau khi xem kết quả vừa rồi, tôi cảm thấy không thoải mái khi nghĩ đến lượng dữ liệu mình đang lưu.</b>", name: 'EMO2', labels: scale_7, required: true },
        { prompt: "<b>EMO3. Sau khi xem kết quả vừa rồi, tôi cảm thấy có động lực hơn để thay đổi hành vi dữ liệu số.</b>", name: 'EMO3', labels: scale_7, required: true }
    ],
    button_label: 'Tiếp tục'
};
timeline.push(phan_G);

const phan_H_I = {
    type: jsPsychSurveyLikert,
    preamble: `<h2 style="text-align: center;">PHẦN H. Ý ĐỊNH THAY ĐỔI</h2>`,
    questions: [
        { prompt: "<b>INT1. Sau khi xem kết quả vừa rồi, tôi dự định sẽ giảm lượng dữ liệu số không cần thiết.</b>", name: 'INT1', labels: scale_7, required: true },
        { prompt: "<b>INT2. Sau khi xem kết quả vừa rồi, tôi dự định thay đổi cách quản lý dữ liệu số trong thời gian tới.</b>", name: 'INT2', labels: scale_7, required: true },
        { prompt: "<b>INT3. Sau khi xem kết quả vừa rồi, tôi sẵn sàng áp dụng các cách quản lý dữ liệu số bền vững hơn.</b>", name: 'INT3', labels: scale_7, required: true },
        { prompt: "<b>Để xác nhận bạn đang đọc kỹ khảo sát, vui lòng chọn: Mức 2 (Không đồng ý)</b>", name: 'Attention_Check', labels: scale_7, required: true }
    ],
    button_label: 'Hoàn thành Khảo sát'
};
timeline.push(phan_H_I);

// ==========================================
// 4. KẾT THÚC, MÃ HÓA VÀ GỬI DỮ LIỆU VỀ GOOGLE SHEETS
// ==========================================
const ket_thuc = {
    type: jsPsychHtmlButtonResponse,
    stimulus: `
        <div id="loading-message">
            <h2 style="color: #f0ad4e;">ĐANG LƯU DỮ LIỆU...</h2>
            <p>Vui lòng không đóng trình duyệt lúc này.</p>
        </div>
    `,
    choices: [], // Ẩn nút bấm để chờ gửi xong
    on_load: function() {
        let finalData = {};
        
        // 1. Thu thập toàn bộ dữ liệu thô
        jsPsych.data.get().values().forEach(trial => {
           if (trial.response) { Object.assign(finalData, trial.response); }
           if (trial.EIS_Score !== undefined) {
               finalData.EIS_Score = trial.EIS_Score;
               finalData.EIS_Level = trial.EIS_Level;
               finalData.Group = trial.Group;
               finalData.Top_Factor = trial.Top_Factor;
           }
        });

        // 2. MÃ HÓA TỰ ĐỘNG (AUTO-CODING) CHO SPSS
        // Mã hóa Phần A
        const mapA1 = {'Dưới 32 GB': 1, 'Từ 32 đến dưới 64 GB': 2, 'Từ 64 đến dưới 128 GB': 3, 'Từ 128 đến dưới 256 GB': 4, 'Từ 256 GB trở lên': 5};
        const mapA2 = {'Dưới 1000': 1, 'Từ 1000 đến dưới 3000': 2, 'Từ 3000 đến dưới 8000': 3, 'Từ 8000 trở lên': 4};
        const mapA3 = {'Không lần nào': 1, 'Từ 1 đến 2 lần': 2, 'Từ 3 đến 5 lần': 3, 'Trên 5 lần': 4};
        const mapA4 = {'Dưới 10 GB': 1, 'Từ 10 đến dưới 30 GB': 2, 'Từ 30 đến dưới 100 GB': 3, 'Từ 100 GB trở lên': 4};
        const mapA5 = {'Dưới 100': 1, 'Từ 100 đến dưới 500': 2, 'Từ 500 đến dưới 2000': 3, 'Trên 2000': 4};
        const mapA6 = {'Gần như không có': 1, 'Dưới 25%': 2, 'Khoảng 25 đến 50%': 3, 'Trên 50%': 4};

        if(finalData.storage) finalData.storage = mapA1[finalData.storage];
        if(finalData.photos) finalData.photos = mapA2[finalData.photos];
        if(finalData.cleaning) finalData.cleaning = mapA3[finalData.cleaning];
        if(finalData.cloud) finalData.cloud = mapA4[finalData.cloud];
        if(finalData.email) finalData.email = mapA5[finalData.email];
        if(finalData.unused) finalData.unused = mapA6[finalData.unused];

        // Mã hóa Thang Likert (Từ 0-6 sang chuẩn 1-7)
        const likertKeys = ['MC1', 'MC2', 'MC3', 'AC1', 'AC2', 'AC3', 'EMO1', 'EMO2', 'EMO3', 'INT1', 'INT2', 'INT3', 'Attention_Check'];
        likertKeys.forEach(key => {
            if (finalData[key] !== undefined) {
                finalData[key] = finalData[key] + 1; 
            }
        });

        // Mã hóa Group cho dễ chạy T-Test (Nhóm A=1, Nhóm B=2)
        if(finalData.Group) finalData.Group_Code = finalData.Group === 'A' ? 1 : 2;

        // 3. Đường link Apps Script của bạn
        const scriptURL = "https://script.google.com/macros/s/AKfycbxXlx8bR6x-3xOhhfjAOVbppV29dTpCoahaYM6ToTzMBiu-DL_TeWpH4hhZ-PNj0MQ/exec";

        // 4. Gửi dữ liệu đi
        fetch(scriptURL, {
            method: "POST",
            mode: "no-cors",
            body: JSON.stringify(finalData),
            headers: {
                "Content-Type": "text/plain;charset=utf-8"
            }
        }).then(() => {
            document.querySelector('.jspsych-content').innerHTML = 
                `<h2 style="color: green;">CẢM ƠN BẠN ĐÃ THAM GIA!</h2>
                 <p>Dữ liệu của bạn đã được ghi nhận thành công.</p>
                 <p>Bạn có thể đóng cửa sổ trình duyệt này.</p>`;
        }).catch(error => {
            document.querySelector('.jspsych-content').innerHTML = 
                `<h2 style="color: red;">CÓ LỖI XẢY RA</h2>
                 <p>Không thể gửi dữ liệu. Vui lòng kiểm tra lại kết nối mạng.</p>`;
            console.error("Lỗi:", error);
        });
    }
};
timeline.push(ket_thuc);

jsPsych.run(timeline);