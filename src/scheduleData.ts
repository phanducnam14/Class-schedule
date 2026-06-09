export interface StudyTopic {
  category: 'AWS' | 'TOEIC' | 'Coding' | 'Project' | 'Career' | 'Other';
  title: string;
  items: string[];
}

export interface DaySchedule {
  dayNumber: number; // 1 to 30
  dateStr: string; // "10/06"
  fullDate: string; // "2026-06-10"
  topics: StudyTopic[];
}

export const SCHEDULE_DATA: DaySchedule[] = [
  {
    dayNumber: 1,
    dateStr: "10/06",
    fullDate: "2026-06-10",
    topics: [
      {
        category: 'AWS',
        title: 'Linux & File System',
        items: [
          'Tìm hiểu Linux là gì',
          'Tìm hiểu Distro Linux (Ubuntu, CentOS, Amazon Linux...)',
          'Cấu trúc File system Linux (/etc, /var, /home...)',
          'Thực hành các lệnh cơ bản: pwd (in đường dẫn hiện tại)',
          'Thực hành lệnh: ls (liệt kê file/thư mục)',
          'Thực hành lệnh: cd (chuyển thư mục)',
          'Thực hành lệnh: mkdir (tạo thư mục mới)',
          'Thực hành lệnh: touch (tạo file rỗng)',
          'Thực hành lệnh: rm (xóa file/thư mục)'
        ]
      },
      {
        category: 'TOEIC',
        title: 'Mini Test',
        items: [
          'Làm 1 mini test 100 câu nghiêm túc',
          'Ghi lại điểm số và ghi chú lỗi sai'
        ]
      },
      {
        category: 'Coding',
        title: 'Lập trình hướng đối tượng (OOP) - Phần 1',
        items: [
          'Định nghĩa Class (Lớp)',
          'Định nghĩa Object (Đối tượng)',
          'Tìm hiểu Constructor (Hàm khởi tạo)'
        ]
      }
    ]
  },
  {
    dayNumber: 2,
    dateStr: "11/06",
    fullDate: "2026-06-11",
    topics: [
      {
        category: 'AWS',
        title: 'Linux Users & Permissions',
        items: [
          'Tìm hiểu User (Người dùng) trong Linux',
          'Tìm hiểu Group (Nhóm người dùng)',
          'Quản lý quyền Permission (Read - Write - Execute)',
          'Sử dụng lệnh chmod để phân quyền',
          'Sử dụng lệnh chown để đổi chủ sở hữu',
          'Sử dụng lệnh sudo để thực thi với quyền siêu quản trị'
        ]
      },
      {
        category: 'TOEIC',
        title: 'Luyện đề Part 1',
        items: [
          'Luyện tập TOEIC Listening Part 1 (Hình ảnh)'
        ]
      },
      {
        category: 'Coding',
        title: 'Học OOP - Tính Đóng Gói',
        items: [
          'Tìm hiểu Encapsulation (Tính đóng gói)',
          'Sử dụng Access Modifiers phổ biến (private, protected, public)'
        ]
      }
    ]
  },
  {
    dayNumber: 3,
    dateStr: "12/06",
    fullDate: "2026-06-12",
    topics: [
      {
        category: 'AWS',
        title: 'Process & Services Management',
        items: [
          'Tìm hiểu Process (Tiến trình) trong Linux',
          'Tìm hiểu Service (Dịch vụ chạy ngầm)',
          'Sử dụng lệnh systemctl để điều khiển dịch vụ (start, stop, status...)',
          'Sử dụng lệnh top để xem tài nguyên hệ thống',
          'Sử dụng lệnh htop trực quan hóa quản lý tiến trình'
        ]
      },
      {
        category: 'TOEIC',
        title: 'Luyện đề Part 2 - Ngày 1',
        items: [
          'Luyện tập TOEIC Listening Part 2 (Hỏi & Đáp)'
        ]
      },
      {
        category: 'Coding',
        title: 'Học OOP - Tính Kế Thừa',
        items: [
          'Tìm hiểu Inheritance (Tính kế thừa)',
          'Cách tái sử dụng code và mở rộng lớp cha'
        ]
      }
    ]
  },
  {
    dayNumber: 4,
    dateStr: "13/06",
    fullDate: "2026-06-13",
    topics: [
      {
        category: 'AWS',
        title: 'Networking & Protocols - Phần 1',
        items: [
          'Tìm hiểu hệ thống phân giải tên miền DNS',
          'Tìm hiểu Domain (Tên miền) hoạt động như thế nào',
          'Tìm hiểu giao thức truyền tải siêu văn bản HTTP'
        ]
      },
      {
        category: 'TOEIC',
        title: 'Luyện đề Part 2 - Ngày 2',
        items: [
          'Tiếp tục nâng cao kỹ năng TOEIC Listening Part 2'
        ]
      },
      {
        category: 'Coding',
        title: 'Học OOP - Tính Đa Hình',
        items: [
          'Tìm hiểu Polymorphism (Tính đa hình)',
          'Phân biệt Method Overriding (Ghi đè) và Method Overloading (Nạp chồng)'
        ]
      }
    ]
  },
  {
    dayNumber: 5,
    dateStr: "14/06",
    fullDate: "2026-06-14",
    topics: [
      {
        category: 'AWS',
        title: 'Networking & Security - Giao Thức Bảo Mật',
        items: [
          'Tìm hiểu HTTPS (HTTP Secure)',
          'Tìm hiểu giao thức mã hóa dữ liệu SSL',
          'Tìm hiểu TLS (Bản nâng cấp bảo mật của SSL)'
        ]
      },
      {
        category: 'TOEIC',
        title: 'Ngữ Pháp - Danh Từ & Động Từ',
        items: [
          'Học lý thuyết và bài tập về Noun (Danh từ)',
          'Học lý thuyết và thực hành Verb (Động từ)'
        ]
      },
      {
        category: 'Coding',
        title: 'Học OOP - Tính Trừu Tượng',
        items: [
          'Tìm hiểu Abstraction (Tính trừu tượng)',
          'Sử dụng Abstract Class trong lập trình thực tế'
        ]
      }
    ]
  },
  {
    dayNumber: 6,
    dateStr: "15/06",
    fullDate: "2026-06-15",
    topics: [
      {
        category: 'AWS',
        title: 'Network & Remote Access',
        items: [
          'Tìm hiểu mô hình TCP/IP và luồng truyền gói tin',
          'Khái niệm Port (Cổng kết nối dịch vụ)',
          'Sử dụng SSH để truy cập điều khiển máy chủ Linux từ xa'
        ]
      },
      {
        category: 'TOEIC',
        title: 'Ngữ Pháp - Tính Từ & Trạng Từ',
        items: [
          'Học lý thuyết và phân biệt Adjective (Tính từ)',
          'Học lý thuyết và cách dùng Adverb (Trạng từ)'
        ]
      },
      {
        category: 'Coding',
        title: 'Interface trong OOP',
        items: [
          'Tìm hiểu khái niệm Interface (Giao diện lập trình)',
          'Cách triển khai Multiple Interfaces và phân biệt với Abstract Class'
        ]
      }
    ]
  },
  {
    dayNumber: 7,
    dateStr: "16/06",
    fullDate: "2026-06-16",
    topics: [
      {
        category: 'AWS',
        title: 'Tổng Ôn Tập Linux & Network',
        items: [
          'Hệ thống hóa toàn bộ kiến thức Linux đã học',
          'Hệ thống hóa lý thuyết về Mạng (DNS, HTTP/S, TCP/IP, SSH)'
        ]
      },
      {
        category: 'TOEIC',
        title: 'Ôn Tập Part 1 & Part 2',
        items: [
          'Ôn lý thuyết các bẫy nghe thường gặp',
          'Luyện đề tổng hợp Part 1 và Part 2'
        ]
      },
      {
        category: 'Coding',
        title: 'Tổng Ôn OOP (Lập trình hướng đối tượng)',
        items: [
          'Giải đề bài tập tổng hợp kết hợp 4 tính chất OOP',
          'Vẽ sơ đồ tư duy (Mindmap) về OOP của riêng bạn'
        ]
      }
    ]
  },
  {
    dayNumber: 8,
    dateStr: "17/06",
    fullDate: "2026-06-17",
    topics: [
      {
        category: 'AWS',
        title: 'Identity and Access Management (IAM) - Phần 1',
        items: [
          'Tìm hiểu IAM Overview (Quản lý định danh và truy cập)',
          'Phân biệt AWS Root User (Tài khoản gốc tối cao)',
          'Khái niệm IAM User (Tài khoản người dùng phụ)'
        ]
      },
      {
        category: 'TOEIC',
        title: 'Luyện đề Part 3 - Ngày 1',
        items: [
          'Luyện tập TOEIC Listening Part 3 (Hội thoại ngắn)'
        ]
      },
      {
        category: 'Coding',
        title: 'SOLID Nguyên Lý - S',
        items: [
          'Tìm hiểu chữ S trong SOLID: Single Responsibility Principle (Nguyên lý đơn nhiệm)',
          'Phân tích code vi phạm và cách khắc phục'
        ]
      }
    ]
  },
  {
    dayNumber: 9,
    dateStr: "18/06",
    fullDate: "2026-06-18",
    topics: [
      {
        category: 'AWS',
        title: 'IAM Groups & Roles',
        items: [
          'Tìm hiểu IAM Group (Nhóm người dùng để gán quyền chung)',
          'Khái niệm IAM Role (Vai trò áp dụng cho user hoặc tài nguyên AWS)',
          'Sự khác nhau cơ bản giữa User, Group và Role'
        ]
      },
      {
        category: 'TOEIC',
        title: 'Luyện đề Part 3 - Ngày 2',
        items: [
          'Nâng cao kỹ năng nghe và đọc lướt câu hỏi Part 3'
        ]
      },
      {
        category: 'Coding',
        title: 'SOLID Nguyên Lý - O',
        items: [
          'Tìm hiểu chữ O trong SOLID: Open/Closed Principle (Nguyên lý mở rộng/hạn chế sửa đổi)',
          'Ví dụ thực tế cải tiến mã nguồn áp dụng Open/Closed Principle'
        ]
      }
    ]
  },
  {
    dayNumber: 10,
    dateStr: "19/06",
    fullDate: "2026-06-19",
    topics: [
      {
        category: 'AWS',
        title: 'IAM Policies',
        items: [
          'Tìm hiểu cấu trúc một IAM Policy JSON document',
          'Phân biệt Allow, Deny, Action, Resource, Condition',
          'Tìm hiểu Managed Policy vs Custom Policy (User-defined)'
        ]
      },
      {
        category: 'TOEIC',
        title: 'Luyện đề Part 4 - Ngày 1',
        items: [
          'Luyện tập TOEIC Listening Part 4 (Bài nói chuyện ngắn)'
        ]
      },
      {
        category: 'Coding',
        title: 'SOLID Nguyên Lý - L',
        items: [
          'Tìm hiểu chữ L trong SOLID: Liskov Substitution Principle (Nguyên lý thay thế Liskov)',
          'Cách thiết kế lớp kế thừa mà không làm vỡ logic nghiệp vụ'
        ]
      }
    ]
  },
  {
    dayNumber: 11,
    dateStr: "20/06",
    fullDate: "2026-06-20",
    topics: [
      {
        category: 'AWS',
        title: 'IAM Hands-on Lab',
        items: [
          'Truy cập AWS Console thiết lập IAM User',
          'Tạo IAM Group và gán IAM Policy',
          'Đăng nhập thử tài khoản IAM User mới tạo để kiểm tra phân quyền'
        ]
      },
      {
        category: 'TOEIC',
        title: 'Luyện đề Part 4 - Ngày 2',
        items: [
          'Tiếp tục luyện nghe và trả lời MCQ Part 4 tốc độ cao'
        ]
      },
      {
        category: 'Coding',
        title: 'SOLID Nguyên Lý - I',
        items: [
          'Tìm hiểu chữ I trong SOLID: Interface Segregation Principle (Nguyên lý phân tách giao diện)',
          'Cách chia nhỏ Interface cồng kềnh thành nhiều interface nhỏ chuyên biệt'
        ]
      }
    ]
  },
  {
    dayNumber: 12,
    dateStr: "21/06",
    fullDate: "2026-06-21",
    topics: [
      {
        category: 'AWS',
        title: 'Elastic Compute Cloud (EC2) Theory',
        items: [
          'Tìm hiểu AWS EC2 là gì (Máy chủ ảo đám mây)',
          'Tìm hiểu các dòng Instance Types (General-purpose, Compute, Memory...)',
          'Lựa chọn cấu hình và mô hình định giá (On-Demand, Reserved, Spot Instance)'
        ]
      },
      {
        category: 'TOEIC',
        title: 'Luyện đề Part 5 - Ngày 1',
        items: [
          'Luyện tập TOEIC Reading Part 5 (Điền vào chỗ trống)'
        ]
      },
      {
        category: 'Coding',
        title: 'SOLID Nguyên Lý - D',
        items: [
          'Tìm hiểu chữ D trong SOLID: Dependency Inversion Principle (Nguyên lý đảo ngược phụ thuộc)',
          'Sự khác bệt giữa Dependency Injection (DI) và Dependency Inversion'
        ]
      }
    ]
  },
  {
    dayNumber: 13,
    dateStr: "22/06",
    fullDate: "2026-06-22",
    topics: [
      {
        category: 'AWS',
        title: 'Launch EC2 Container Instance',
        items: [
          'Hướng dẫn tạo cặp khóa Key Pair (.pem, .ppk)',
          'Cấu hình Network Settings trên bảng điều khiển EC2',
          'Khởi chạy thành công một phiên bản EC2 Linux'
        ]
      },
      {
        category: 'TOEIC',
        title: 'Luyện đề Part 5 - Ngày 2',
        items: [
          'Tập trung luyện cấu trúc ngữ pháp và từ vựng trong Part 5'
        ]
      },
      {
        category: 'Coding',
        title: 'Tổng Ôn Tập Nguyên Lý SOLID',
        items: [
          'Review lại 5 chữ cái viết tắt của S-O-L-I-D',
          'Làm bài tập thiết kế hệ thống áp dụng trọn vẹn SOLID'
        ]
      }
    ]
  },
  {
    dayNumber: 14,
    dateStr: "23/06",
    fullDate: "2026-06-23",
    topics: [
      {
        category: 'AWS',
        title: 'EC2 Administration & Web Server',
        items: [
          'Thực hành SSH Client kết nối tới EC2 Instance từ máy cá nhân',
          'Cập nhật hệ điều hành (yum/apt update)',
          'Thực hành cài đặt Web Server Nginx trên EC2',
          'Kích hoạt Nginx service chạy cùng hệ thống',
          'Kiểm tra địa chỉ IP Public của EC2 xem trang chào mừng của Nginx'
        ]
      },
      {
        category: 'TOEIC',
        title: 'Luyện đề Part 5 - Ngày 3',
        items: [
          'Áp dụng quy tắc đoán từ loại nhanh để giải đề Part 5'
        ]
      },
      {
        category: 'Coding',
        title: 'Clean Code - Giới Thiệu',
        items: [
          'Tìm hiểu Clean Code là gì (Mã nguồn sạch)',
          'Tại sao viết code sạch lại sống còn cho dự án lâu dài'
        ]
      }
    ]
  },
  {
    dayNumber: 15,
    dateStr: "24/06",
    fullDate: "2026-06-24",
    topics: [
      {
        category: 'AWS',
        title: 'Simple Storage Service (S3) Theory',
        items: [
          'Tìm hiểu AWS S3 là gì (Dịch vụ lưu trữ đối tượng toàn cầu)',
          'Hiểu khái niệm Buckets (Xô chứa) và Objects (Đối tượng lưu trữ)',
          'Tìm hiểu các phân cấp lưu trữ (S3 Standard, S3 IA, S3 Glacier...)'
        ]
      },
      {
        category: 'TOEIC',
        title: 'Luyện đề Part 6 - Ngày 1',
        items: [
          'Luyện tập TOEIC Reading Part 6 (Điền vào đoạn văn)'
        ]
      },
      {
        category: 'Coding',
        title: 'Clean Code - Quy Tắc Đặt Tên',
        items: [
          'Quy tắc đặt tên biến, hàm, lớp rõ ràng mang tính mô tả (Meaningful Names)',
          'Tránh đặt tên viết tắt khó hiểu, đặt tên nhất quán theo một ngôn ngữ'
        ]
      }
    ]
  },
  {
    dayNumber: 16,
    dateStr: "25/06",
    fullDate: "2026-06-25",
    topics: [
      {
        category: 'AWS',
        title: 'S3 Hands-on Practice',
        items: [
          'Tạo một S3 Bucket mới trên AWS Console',
          'Thử nghiệm Upload và Download file dữ liệu',
          'Cấu hình phân quyền Static Website Hosting để hiển thị web tĩnh trực tiếp từ S3'
        ]
      },
      {
        category: 'TOEIC',
        title: 'Luyện đề Part 6 - Ngày 2',
        items: [
          'Ôn tập từ nối, cấu trúc chuyển ý trong các đoạn văn của Part 6'
        ]
      },
      {
        category: 'Coding',
        title: 'Clean Code - Thiết Kế Hàm',
        items: [
          'Thiết kế hàm có kích thước nhỏ gọn (Small)',
          'Nguyên tắc One Thing: Mỗi hàm chỉ làm duy nhất một việc',
          'Hạn chế tối đa số lượng đối số truyền vào hàm (Arguments)'
        ]
      }
    ]
  },
  {
    dayNumber: 17,
    dateStr: "26/06",
    fullDate: "2026-06-26",
    topics: [
      {
        category: 'AWS',
        title: 'Virtual Private Cloud (VPC) Overview',
        items: [
          'Tìm hiểu mạng ảo riêng tư AWS VPC',
          'Cách phân chia dải IP theo chuẩn Classless Inter-Domain Routing (CIDR)',
          'Khái niệm Internet Gateway (IGW) - Cổng kết nối ra Internet'
        ]
      },
      {
        category: 'TOEIC',
        title: 'Luyện đề Part 6 - Ngày 3',
        items: [
          'Tăng tốc xử lý bài tập Part 6 giới hạn thời gian'
        ]
      },
      {
        category: 'Coding',
        title: 'Clean Code - Thiết Kế Lớp',
        items: [
          'Quy tắc thiết kế Class nhỏ gọn, duy trì chuẩn gắn kết cao (Cohesion)',
          'Tránh tạo God Class (Lớp việc gì cũng làm)'
        ]
      }
    ]
  },
  {
    dayNumber: 18,
    dateStr: "27/06",
    fullDate: "2026-06-27",
    topics: [
      {
        category: 'AWS',
        title: 'VPC Subnets',
        items: [
          'Khái niệm Subnet (Mạng con trong VPC)',
          'Phân biệt Public Subnet (Có định tuyến ra Internet Gateway)',
          'Phân biệt Private Subnet (Kính, an toàn, không có route trực tiếp ra ngoài)'
        ]
      },
      {
        category: 'TOEIC',
        title: 'Luyện đề Part 7 - Ngày 1',
        items: [
          'Học chiến thuật làm TOEIC Reading Part 7 (Đọc hiểu đoạn đơn)'
        ]
      },
      {
        category: 'Coding',
        title: 'Refactoring - Cải Tiến Mã Nguồn (Phần 1)',
        items: [
          'Kỹ thuật phát hiện Code Smells (Mùi hôi trong code)',
          'Tại sao luôn cần refactor code định kỳ để tránh nợ kỹ thuật (Technical Debt)'
        ]
      }
    ]
  },
  {
    dayNumber: 19,
    dateStr: "28/06",
    fullDate: "2026-06-28",
    topics: [
      {
        category: 'AWS',
        title: 'Route Table & Định Tuyến',
        items: [
          'Tìm hiểu Route Table (Bảng định tuyến đường đi gói tin)',
          'Liên kết Subnet vào Route Table tương ứng',
          'Cấu hình Local Route và Internet Route (0.0.0.0/0)'
        ]
      },
      {
        category: 'TOEIC',
        title: 'Luyện đề Part 7 - Ngày 2',
        items: [
          'Chiến thuật đọc lướt (Skimming) và quét từ khóa (Scanning) trong Part 7'
        ]
      },
      {
        category: 'Coding',
        title: 'Refactoring - Kỹ Thuật Thực Tế (Phần 2)',
        items: [
          'Thực hành kỹ thuật Extract Method (Trích xuất hàm phụ)',
          'Kỹ thuật Rename, Inline Variable và đơn giản hóa biểu thức điều kiện 복잡'
        ]
      }
    ]
  },
  {
    dayNumber: 20,
    dateStr: "29/06",
    fullDate: "2026-06-29",
    topics: [
      {
        category: 'AWS',
        title: 'Security Groups - Tường Lửa Bảo Mật',
        items: [
          'Tìm hiểu Security Group (Tường lửa ở cấp độ Instance)',
          'Cách cấu hình Inbound Rules (Quy chuẩn luồng vào - nới lỏng SSH, HTTP, HTTPS)',
          'Cách cấu hình Outbound Rules (Quy chuẩn luồng ra - mặc định mở hết)',
          'Phân biệt Security Group (Stateful) với Network Access Control List (NACL - Stateless)'
        ]
      },
      {
        category: 'TOEIC',
        title: 'Luyện đề Part 7 - Ngày 3',
        items: [
          'Luyện tập đọc hiểu đoạn kép và đoạn ba phức tạp'
        ]
      },
      {
        category: 'Coding',
        title: 'Git Cơ Bản',
        items: [
          'Khởi tạo kho chứa mới: git init',
          'Theo dõi thay đổi: git status, git add',
          'Đóng gói lịch sử: git commit -m "messsage"',
          'Xem lịch sử: git log'
        ]
      }
    ]
  },
  {
    dayNumber: 21,
    dateStr: "30/06",
    fullDate: "2026-06-30",
    topics: [
      {
        category: 'AWS',
        title: 'Tổng Ôn Tập Cloud Infrastructure',
        items: [
          'Hệ thống hóa kiến thức IAM (Định danh tài khoản)',
          'Hệ thống hóa dịch vụ máy chủ ảo EC2',
          'Hệ thống hóa dịch vụ lưu trữ dự phòng S3',
          'Hệ thống hóa mô hình kiến trúc mạng ảo riêng biệt VPC'
        ]
      },
      {
        category: 'TOEIC',
        title: 'Thực Hiện Mini Test Tổng Hợp',
        items: [
          'Làm 1 mini test full-time để rà soát lực học',
          'Đánh giá tiến bộ điểm số so với Ngày 1'
        ]
      },
      {
        category: 'Coding',
        title: 'Mạng Xã Hội Lập Trình GitHub',
        items: [
          'Tạo tài khoản và tạo Repository trên GitHub Website',
          'Liên kết local repository và đẩy source code lên: git push -u origin main',
          'Tìm hiểu quy trình tải code về: git clone, git pull'
        ]
      }
    ]
  },
  {
    dayNumber: 22,
    dateStr: "01/07",
    fullDate: "2026-07-01",
    topics: [
      {
        category: 'AWS',
        title: 'Docker Containers Architecture',
        items: [
          'Tìm hiểu container là gì và so sánh với máy ảo truyền thống (VM)',
          'Ý nghĩa của Docker giúp đóng gói ứng dụng đồng nhất mọi môi trường',
          'Kiến trúc Docker Engine: Docker Daemon, Client, Images, Containers'
        ]
      },
      {
        category: 'TOEIC',
        title: 'Tổng Ôn Listening (Phần Nghe)',
        items: [
          'Nghe lại các phần thu âm đã sửa lỗi sai',
          'Tìm từ vựng mới phát âm chưa chuẩn để học bổ sung'
        ]
      },
      {
        category: 'Coding',
        title: 'Quản Lý Nhánh Trên Git (Branch)',
        items: [
          'Khái niệm phân nhánh giúp phát triển tính năng độc lập',
          'Tạo nhánh mới: git branch <name>',
          'Chuyển chi tiết nhánh làm việc: git checkout <name> hoặc git switch'
        ]
      }
    ]
  },
  {
    dayNumber: 23,
    dateStr: "02/07",
    fullDate: "2026-07-02",
    topics: [
      {
        category: 'AWS',
        title: 'Write Dockerfile',
        items: [
          'Tìm hiểu các chỉ thị viết Dockerfile: FROM, RUN, COPY, EXPOSE, CMD, ENTRYPOINT',
          'Thực hành viết một Dockerfile đơn giản đóng gói ứng dụng web tĩnh của bạn',
          'Tiến hành xây dựng hình ảnh: docker build -t <app-name> .'
        ]
      },
      {
        category: 'TOEIC',
        title: 'Luyện Nghe Cường Độ Cao',
        items: [
          'Thực hành làm đề Listening đầy đủ trong vòng 45 phút không nghỉ'
        ]
      },
      {
        category: 'Coding',
        title: 'Hợp Nhất Code (Git Merge)',
        items: [
          'Quy trình gộp code từ nhánh tính năng về nhánh chính: git merge <branch>',
          'Cách xử lý và giải quyết khi xảy ra mâu thuẫn code (Merge Conflict)'
        ]
      }
    ]
  },
  {
    dayNumber: 24,
    dateStr: "03/07",
    fullDate: "2026-07-03",
    topics: [
      {
        category: 'AWS',
        title: 'Docker Compose - Quản Lý Đa Container',
        items: [
          'Tại sao cần Docker Compose để định hình hệ thống nhiều container',
          'Cấu trúc file docker-compose.yml',
          'Sử dụng lệnh đưa nhiều container lên đồng bộ: docker-compose up -d',
          'Sử dụng lệnh hạ toàn hệ thống: docker-compose down'
        ]
      },
      {
        category: 'TOEIC',
        title: 'Tổng Ôn Reading (Phần Đọc)',
        items: [
          'Đọc hiểu nhanh báo chí, tài liệu tiếng Anh công sở',
          'Hệ thống hóa ngữ pháp cốt lõi hay ra trong bài thi'
        ]
      },
      {
        category: 'Coding',
        title: 'Pull Request & Git Flow',
        items: [
          'Tạo một Pull Request (Yêu cầu kéo code gộp nhánh) trên GitHub',
          'Tìm hiểu quy trình phối hợp nhóm bằng Git Flow thực tế doanh nghiệp'
        ]
      }
    ]
  },
  {
    dayNumber: 25,
    dateStr: "04/07",
    fullDate: "2026-07-04",
    topics: [
      {
        category: 'AWS',
        title: 'Docker Container Security',
        items: [
          'Quy tắc bảo mật container: Tránh chạy container bằng quyền root',
          'Kỹ thuật quét lỗ hổng bảo mật trực tiếp trên Docker Image',
          'Tối ưu hóa dung lượng Image bằng Multi-stage build'
        ]
      },
      {
        category: 'TOEIC',
        title: 'Luyện Đọc Cường Độ Cao',
        items: [
          'Thực hành làm đề Reading đầy đủ trong vòng 75 phút tập trung cao độ'
        ]
      },
      {
        category: 'Coding',
        title: 'Code Review - Đánh Giá Chất Lượng Code',
        items: [
          'Tại sao cần Code Review trong đội ngũ công nghệ',
          'Cách viết comment mang tính xây dựng, góp ý cải tạo cấu trúc code'
        ]
      }
    ]
  },
  {
    dayNumber: 26,
    dateStr: "05/07",
    fullDate: "2026-07-05",
    topics: [
      {
        category: 'AWS',
        title: 'GitHub Actions Continuous Integration',
        items: [
          'Khái niệm về Workflow, Event, Runner, Jobs, Steps',
          'Cấu trúc tệp định nghĩa tự động hóa luồng làm việc .github/workflows/*.yml',
          'Thiết lập luồng tự động chạy test hoặc linter khi pushing code'
        ]
      },
      {
        category: 'TOEIC',
        title: 'Thực Chiến Full Listening Test',
        items: [
          'Giải trọn vẹn 100 câu nghe thử thách áp lực phòng thi thực tế',
          'Tính điểm và phân tích thế mạnh/điểm yếu hiện tại'
        ]
      },
      {
        category: 'Coding',
        title: 'Review Real PR (Quan Sát Thực Tế)',
        items: [
          'Xem các Pull Request mở trên dự án Open-Source GitHub',
          'Phân tích các phản biện cải tổ code của lập trình viên quốc tế'
        ]
      }
    ]
  },
  {
    dayNumber: 27,
    dateStr: "06/07",
    fullDate: "2026-07-06",
    topics: [
      {
        category: 'AWS',
        title: 'CI/CD Pipeline Integration',
        items: [
          'Continuous Deployment (Triển khai liên tục) lên máy chủ AWS EC2 thông qua script',
          'Thiết lập thông tin đăng nhập máy chủ SSH dưới dạng GitHub Secrets bảo mật'
        ]
      },
      {
        category: 'TOEIC',
        title: 'Thực Chiến Full Reading Test',
        items: [
          'Giải trọn vẹn 100 câu đọc căn đúng 75 phút để tăng kỹ năng phân phối thời gian',
          'Chấm điểm và hệ thống lại lỗ hổng từ vựng/ngữ pháp'
        ]
      },
      {
        category: 'Coding',
        title: 'Design Pattern - Singleton',
        items: [
          'Mẫu thiết kế Singleton dảm bảo một Class chỉ có duy nhất một thực thể toàn cục',
          'Thực hành viết Singleton Pattern bằng Code TypeScript'
        ]
      }
    ]
  },
  {
    dayNumber: 28,
    dateStr: "07/07",
    fullDate: "2026-07-07",
    topics: [
      {
        category: 'AWS',
        title: 'AWS CloudWatch & Monitoring',
        items: [
          'Tìm hiểu AWS CloudWatch theo dõi hiệu năng hệ thống máy chủ',
          'Cài đặt ghi nhận sự kiện bản ghi Log Group',
          'Cấu hình báo động Alarm kích hoạt gửi email cảnh báo khi hệ thống quá tải CPU'
        ]
      },
      {
        category: 'TOEIC',
        title: 'Chinh Phục Full Mock Test 1',
        items: [
          'Thi thử toàn bộ đề thi 200 câu nghe và đọc liên tiếp 2 tiếng đồng hồ',
          'Ghi nhận tiến bộ bứt phá so với các chỉ số ban đầu'
        ]
      },
      {
        category: 'Coding',
        title: 'Design Pattern - Factory Method',
        items: [
          'Hiểu nguyên lý Factory (Nhà máy sản xuất đối tượng linh hoạt)',
          'Tạo lập các đối tượng không cần chỉ định cụ thể lớp cần tạo'
        ]
      }
    ]
  },
  {
    dayNumber: 29,
    dateStr: "08/07",
    fullDate: "2026-07-08",
    topics: [
      {
        category: 'Project',
        title: 'Tạo Dự Án Kết Thúc Khóa Học (Cơ Bản)',
        items: [
          'Xây dựng Frontend ứng dụng web tĩnh của cá nhân',
          'Đóng gói thành công ứng dụng vào Docker Image',
          'Chạy Container Image tĩnh trong EC2 Server',
          'Thiết lập GitHub Actions tự động Deploy khi cập nhật mã nguồn',
          'Sử dụng CloudWatch để giám sát CPU/Ram máy chủ'
        ]
      },
      {
        category: 'TOEIC',
        title: 'Chinh Phục Full Mock Test 2',
        items: [
          'Tiếp tục thi thử 1 đề TOEIC đầy đủ',
          'Tối ưu cách làm nhanh, rèn luyện ý chí tập trung cao độ'
        ]
      },
      {
        category: 'Coding',
        title: 'Design Pattern - Strategy Pattern',
        items: [
          'Mẫu chiến lược giúp thay đổi thuật toán xử lý linh hoạt lúc chạy chương trình (Runtime)',
          'Khởi tạo và cấu hình Strategy cho một bài toán ví dụ thực tế'
        ]
      }
    ]
  },
  {
    dayNumber: 30,
    dateStr: "09/07",
    fullDate: "2026-07-09",
    topics: [
      {
        category: 'Project',
        title: 'Hoàn Thiện Dự Án Đám Mây Cá Nhân',
        items: [
          'Kiểm tra rà soát lỗi liên kết CI/CD',
          'Chạy tối ưu hóa CDN hoặc bảo mật Inbound/Outbound cổng kết nối',
          'Báo cáo và cấu hình trang công khai'
        ]
      },
      {
        category: 'Career',
        title: 'Cập Nhật Hồ Sơ Chuyên Nghiệp',
        items: [
          'Cập nhật tóm tắt dự án vào CV cá nhân',
          'Cập nhật thành tựu và dự án lên LinkedIN',
          'Đánh bóng trang GitHub cá nhân thật sạch, ghim dự án tâm đắc lên đầu'
        ]
      },
      {
        category: 'TOEIC',
        title: 'Mock Test Cuối Cùng',
        items: [
          'Thi thử đề chuẩn cuối cùng để lấy năng lượng tự tin'
        ]
      },
      {
        category: 'Coding',
        title: 'Tổng Ôn Tập Kiến Thức Lập Trình',
        items: [
          'Xem lại toàn bộ OOP nền tảng',
          'Review 5 nguyên lý SOLID sống còn',
          'Tự tin tóm tắt quy chuẩn viết Clean Code đã lĩnh hội'
        ]
      }
    ]
  }
];
