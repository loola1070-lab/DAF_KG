import { DomainItem } from "@/types/portal";

export const SCHOOL_INFO = {
  name: "مدارس دار الفرسان الأهلية",
  portalTitle: "بوابة الشواهد الرقمية",
  description: "بوابة توثيق وعرض شواهد التقويم المدرسي – مرحلة رياض الأطفال",
  stage: "رياض أطفال",
  logoUrl: "https://files.catbox.moe/qtisa7.png",
  preparedBy: "ليلى الغامدي",
  supervisedBy: "أ. ملاك سعد المطيري",
  vicePrincipal: "هند الغانمي",
};

/**
 * دالة مساعدة لاستخراج معرّف Google Drive تلقائياً من أي رابط ملف أو مجلد
 */
export function extractDriveId(url: string): string {
  const folderMatch = url.match(/\/folders\/([a-zA-Z0-9_-]+)/);
  if (folderMatch) return folderMatch[1];
  const fileMatch = url.match(/\/d\/([a-zA-Z0-9_-]+)/);
  if (fileMatch) return fileMatch[1];
  const idParamMatch = url.match(/[?&]id=([a-zA-Z0-9_-]+)/);
  if (idParamMatch) return idParamMatch[1];
  return url;
}

export const PORTAL_DOMAINS: DomainItem[] = [
  {
    "id": "school-management",
    "number": "1",
    "title": "1 - الإدارة المدرسية",
    "indicators": [
      {
        "id": "ind-1-1",
        "code": "1-1-1-2",
        "standard": "التخطيط",
        "title": "تضع المدرسة خطة تشغيلية شاملة وفق أهداف تطويرية محددة.",
        "folderId": "1esnQcSmPGsBMRm7wJ3oBApcHONhsuN46",
        "folderUrl": "https://drive.google.com/drive/folders/1esnQcSmPGsBMRm7wJ3oBApcHONhsuN46?usp=drive_link",
        "evidences": []
      },
      {
        "id": "ind-1-2",
        "code": "1-1-1-2",
        "standard": "التخطيط",
        "title": "تتابع المدرسة تنفيذ خطتها التشغيلية وتطورها بما يضمن تحقيق أهدافه",
        "folderId": "1YFS6OjWX0YfgsTXOqsGjAJJaeAJ4inZd",
        "folderUrl": "https://drive.google.com/drive/folders/1YFS6OjWX0YfgsTXOqsGjAJJaeAJ4inZd?usp=drive_link",
        "evidences": []
      },
      {
        "id": "ind-1-3",
        "code": "1-2-1-1",
        "standard": "قيادة العملية التعليمية",
        "title": "تعزز المدرسة القيم الإسلامية والهوية الوطنية.",
        "folderId": "1JtShauUkPTNTZRABjUgR4iXDjnH1ZYKV",
        "folderUrl": "https://drive.google.com/drive/folders/1JtShauUkPTNTZRABjUgR4iXDjnH1ZYKV?usp=drive_link",
        "evidences": []
      },
      {
        "id": "ind-1-4",
        "code": "1-2-1-2",
        "standard": "قيادة العملية التعليمية",
        "title": "تطبق المدرسة قيم مهنة التعليم وأخلاقياتها، وتتابع الالتزام بها.",
        "folderId": "1pWw4RlWJKO7fPSQxB9kcZRaufjq_gUsu",
        "folderUrl": "https://drive.google.com/drive/folders/1pWw4RlWJKO7fPSQxB9kcZRaufjq_gUsu?usp=drive_link",
        "evidences": []
      },
      {
        "id": "ind-1-5",
        "code": "1-2-1-3",
        "standard": "قيادة العملية التعليمية",
        "title": "تطبق المدرسة إجراءات محددة لدعم الانضباط المدرسي، وتتابع الالتزام بها.",
        "folderId": "1HunB-cw6jkGZxuO8b_JjiSThi68tKrJ1",
        "folderUrl": "https://drive.google.com/drive/folders/1HunB-cw6jkGZxuO8b_JjiSThi68tKrJ1?usp=drive_link",
        "evidences": []
      },
      {
        "id": "ind-1-6",
        "code": "1-2-1-4",
        "standard": "قيادة العملية التعليمية",
        "title": "تنفذ المدرسة برامج وأنشطة تربوية داعمة للسلوك الإيجابي لدى الأطفال، ومنهم ذوو الإعاقة والموهوبون، وتتابعها.",
        "folderId": "1eLmioSBXuDJbSU8K6_qNn_m4mcAcEWLz",
        "folderUrl": "https://drive.google.com/drive/folders/1eLmioSBXuDJbSU8K6_qNn_m4mcAcEWLz?usp=drive_link",
        "evidences": []
      },
      {
        "id": "ind-1-7",
        "code": "1-2-1-5",
        "standard": "قيادة العملية التعليمية",
        "title": "تنفذ المدرسة برامج وأنشطة إثرائية؛ لتطوير مواهب الأطفال وتهيئهم للمستقبل وتتابعها.",
        "folderId": "1mqnIbIQAvNQnlIWD_mxRlCJ8UkZMPCkX",
        "folderUrl": "https://drive.google.com/drive/folders/1mqnIbIQAvNQnlIWD_mxRlCJ8UkZMPCkX?usp=drive_link",
        "evidences": []
      },
      {
        "id": "ind-1-8",
        "code": "1-3-1-1",
        "standard": "المجتمع المدرسي",
        "title": "تعزز المدرسة بناء العلاقات الإيجابية والتعاون في المجتمع المدرسي.",
        "folderId": "1ZZM7Ekkb5P03GMRoW2GEFvqH-BhUibkI",
        "folderUrl": "https://drive.google.com/drive/folders/1ZZM7Ekkb5P03GMRoW2GEFvqH-BhUibkI?usp=drive_link",
        "evidences": []
      },
      {
        "id": "ind-1-9",
        "code": "1-3-1-2",
        "standard": "المجتمع المدرسي",
        "title": "تعزز المدرسة مشاركة الأسرة في تعلم أطفالهم، والتحضير لمستقبلهم.",
        "folderId": "1LILWTc6zONzNAXy86ydhMkj1zhiIw1J1",
        "folderUrl": "https://drive.google.com/drive/folders/1LILWTc6zONzNAXy86ydhMkj1zhiIw1J1?usp=drive_link",
        "evidences": []
      },
      {
        "id": "ind-1-10",
        "code": "1-3-1-3",
        "standard": "المجتمع المدرسي",
        "title": "تعزز المدرسة الشراكة المجتمعية لدعم التعلم والتأثير الإيجابي في المجتمع.",
        "folderId": "1ZWxO3w-3JYuiW74NYik0-5qlaO2qrjeF",
        "folderUrl": "https://drive.google.com/drive/folders/1ZWxO3w-3JYuiW74NYik0-5qlaO2qrjeF?usp=drive_link",
        "evidences": []
      },
      {
        "id": "ind-1-11",
        "code": "1-4-1-1",
        "standard": "التطوير المؤسسي",
        "title": "توفر المدرسة كادرًا تعليميًّا مكتملاً ومؤهلاً بما يتسق مع المهام الموكلة له.",
        "folderId": "14RgnAbSLU12SA9yHK9Irwi5Bid532xHe",
        "folderUrl": "https://drive.google.com/drive/folders/14RgnAbSLU12SA9yHK9Irwi5Bid532xHe?usp=drive_link",
        "evidences": []
      },
      {
        "id": "ind-1-12",
        "code": "1-4-1-2",
        "standard": "التطوير المؤسسي",
        "title": "توفر المدرسة كادرًا إداريًّا مكتملاً ومؤهلاً بما يتسق مع المهام الموكلة له.",
        "folderId": "10XbO0xBaReZzs8B2hzQPMn36VyBQkRt4",
        "folderUrl": "https://drive.google.com/drive/folders/10XbO0xBaReZzs8B2hzQPMn36VyBQkRt4?usp=drive_link",
        "evidences": []
      },
      {
        "id": "ind-1-13",
        "code": "1-4-1-3",
        "standard": "التطوير المؤسسي",
        "title": "تظهر المدرسة الملاءة والاستدامة المالية.",
        "folderId": "1t65rN0CfsWH8vpwGxYvYlqxyE8pdDnEw",
        "folderUrl": "https://drive.google.com/drive/folders/1t65rN0CfsWH8vpwGxYvYlqxyE8pdDnEw?usp=drive_link",
        "evidences": []
      },
      {
        "id": "ind-1-14",
        "code": "1-4-1-4",
        "standard": "التطوير المؤسسي",
        "title": "تدعم المدرسة منسوبيها للحصول على الرخص المهنية، وتتابعها.",
        "folderId": "18r0UbMkAJaiPmnxdzPRZbkyAX2tIZQNL",
        "folderUrl": "https://drive.google.com/drive/folders/18r0UbMkAJaiPmnxdzPRZbkyAX2tIZQNL?usp=drive_link",
        "evidences": []
      },
      {
        "id": "ind-1-15",
        "code": "1-4-1-5",
        "standard": "التطوير المؤسسي",
        "title": "تدعم المدرسة التطوير المهني لمنسوبيها وفقًا لنتائج التقويم واحتياجاتهم.",
        "folderId": "1ZNZtrDIEyTkvbvm7UjGmCI89jpC0zYXl",
        "folderUrl": "https://drive.google.com/drive/folders/1ZNZtrDIEyTkvbvm7UjGmCI89jpC0zYXl?usp=drive_link",
        "evidences": []
      },
      {
        "id": "ind-1-16",
        "code": "1-4-1-6",
        "standard": "التطوير المؤسسي",
        "title": "تطبق المدرسة التقويم الذاتيّ المبنيّ على المعايير المعتمدة من الهيئة بشكل مستمر.",
        "folderId": "12zUXf46sB4B6uw-m_DKiiZiGQBINItHd",
        "folderUrl": "https://drive.google.com/drive/folders/12zUXf46sB4B6uw-m_DKiiZiGQBINItHd?usp=drive_link",
        "evidences": []
      },
      {
        "id": "ind-1-17",
        "code": "1-4-1-7",
        "standard": "التطوير المؤسسي",
        "title": "تنفذ المدرسة خطة التحسين بناء على نتائج التقويم المدرسي، وتتابعها.",
        "folderId": "18zS8wOiEt65jedwQ-LSAserptBNtlIOJ",
        "folderUrl": "https://drive.google.com/drive/folders/18zS8wOiEt65jedwQ-LSAserptBNtlIOJ?usp=drive_link",
        "evidences": []
      },
      {
        "id": "ind-1-18",
        "code": "1-5-1-1",
        "standard": "حقوق الطفل وحمايته",
        "title": "تلتزم المدرسة بالمحافظة على حقوق الأطفال، وحمايتهم.",
        "folderId": "1J9em3BBfGPchR_zQNN9vce2Epw1W8JAJ",
        "folderUrl": "https://drive.google.com/drive/folders/1J9em3BBfGPchR_zQNN9vce2Epw1W8JAJ?usp=drive_link",
        "evidences": []
      },
      {
        "id": "ind-1-19",
        "code": "1-5-1-2",
        "standard": "حقوق الطفل وحمايته",
        "title": "توفر المدرسة مناخًا آمنًا للتعلم والنمو نفسيًّا واجتماعيًّا.",
        "folderId": "1WR7oU8WMplndyhv-90TD-NzbDtnQOZC4",
        "folderUrl": "https://drive.google.com/drive/folders/1WR7oU8WMplndyhv-90TD-NzbDtnQOZC4?usp=drive_link",
        "evidences": []
      },
      {
        "id": "ind-1-20",
        "code": "1-5-1-3",
        "standard": "حقوق الطفل وحمايته",
        "title": "تلتزم المدرسة بالمحافظة على صحة الأطفال.",
        "folderId": "1VrxJQENt6JSqm9wN4VOMozlyAo5FKYJU",
        "folderUrl": "https://drive.google.com/drive/folders/1VrxJQENt6JSqm9wN4VOMozlyAo5FKYJU?usp=drive_link",
        "evidences": []
      }
    ]
  },
  {
    "id": "teaching-and-learning",
    "number": "2",
    "title": "2 - التعليم والتعلم",
    "indicators": [
      {
        "id": "ind-2-1",
        "code": "2-1-1-1",
        "standard": "بناء خبرات التعليم",
        "title": "توفر المدرسة فرصًا متكافئة للتعلم تلبي احتياجات الأطفال، ومنهم ذوو الإعاقة والموهوبون.",
        "folderId": "1Q_lR8Jb0nNpSaac0TRTxyYp-ORHgAtuI",
        "folderUrl": "https://drive.google.com/drive/folders/1Q_lR8Jb0nNpSaac0TRTxyYp-ORHgAtuI?usp=drive_link",
        "evidences": []
      },
      {
        "id": "ind-2-2",
        "code": "2-1-1-2",
        "standard": "بناء خبرات التعليم",
        "title": "تدعم المدرسة تنفيذ المناهج بما يحقق نواتج التعلم المستهدفة.",
        "folderId": "1e5qwuUhw11su9AJ_Id2xyB-3orwJ1elo",
        "folderUrl": "https://drive.google.com/drive/folders/1e5qwuUhw11su9AJ_Id2xyB-3orwJ1elo?usp=drive_link",
        "evidences": []
      },
      {
        "id": "ind-2-3",
        "code": "2-1-1-3",
        "standard": "بناء خبرات التعليم",
        "title": "تنوع المدرسة في إستراتيجيات التعليم والتعلم؛ لتلبية احتياجات الأطفال، ودعم تعلمهم.",
        "folderId": "1aLxJNd9MyXZeW326Ww8gacpdii9BblwX",
        "folderUrl": "https://drive.google.com/drive/folders/1aLxJNd9MyXZeW326Ww8gacpdii9BblwX?usp=drive_link",
        "evidences": []
      },
      {
        "id": "ind-2-4",
        "code": "2-1-1-4",
        "standard": "بناء خبرات التعليم",
        "title": "تفعل المدرسة التقنية الرقمية؛ لدعم تعلم الأطفال وتلبية احتياجاتهم.",
        "folderId": "1JDzR4xc8f6v3nmimSA_XlLiReN_ut0RA",
        "folderUrl": "https://drive.google.com/drive/folders/1JDzR4xc8f6v3nmimSA_XlLiReN_ut0RA?usp=drive_link",
        "evidences": []
      },
      {
        "id": "ind-2-5",
        "code": "2-1-1-5",
        "standard": "بناء خبرات التعليم",
        "title": "تنفذ المدرسة أنشطة تعلم تطبيقية ترتبط بحياة الأطفال.",
        "folderId": "18B-Wgc6-Y2Jkyp7I-MLGwAgKsO9UUl3j",
        "folderUrl": "https://drive.google.com/drive/folders/18B-Wgc6-Y2Jkyp7I-MLGwAgKsO9UUl3j?usp=drive_link",
        "evidences": []
      },
      {
        "id": "ind-2-6",
        "code": "2-1-1-6",
        "standard": "بناء خبرات التعليم",
        "title": "تنمي المدرسة المهارات اللغوية والعددية الأساسية لدى الأطفال.",
        "folderId": "1gg9mXACxnrOzmD9Ig1ZMjsbC-vhUZdQG",
        "folderUrl": "https://drive.google.com/drive/folders/1gg9mXACxnrOzmD9Ig1ZMjsbC-vhUZdQG?usp=drive_link",
        "evidences": []
      },
      {
        "id": "ind-2-7",
        "code": "2-1-1-7",
        "standard": "بناء خبرات التعليم",
        "title": "تنمي المدرسة مهارات التفكير والاستقصاء لدى الأطفال.",
        "folderId": "1KcwkxkpMsw5jfrt0i1zhKc6-c3PCyHX5",
        "folderUrl": "https://drive.google.com/drive/folders/1KcwkxkpMsw5jfrt0i1zhKc6-c3PCyHX5?usp=drive_link",
        "evidences": []
      },
      {
        "id": "ind-2-8",
        "code": "2-1-1-8",
        "standard": "بناء خبرات التعليم",
        "title": "تنمي المدرسة المهارات العاطفية والاجتماعية لدى الأطفال.",
        "folderId": "1dNPGYOUg4jkfnkH8da8YA7Iu1_rmqX6f",
        "folderUrl": "https://drive.google.com/drive/folders/1dNPGYOUg4jkfnkH8da8YA7Iu1_rmqX6f?usp=drive_link",
        "evidences": []
      },
      {
        "id": "ind-2-9",
        "code": "2-1-1-9",
        "standard": "بناء خبرات التعليم",
        "title": "تنمّي المدرسة المهارات الحركية لدى الأطفال.",
        "folderId": "11H0i9NS5dFvm2tP3rIVofXvq9aqGKZr2",
        "folderUrl": "https://drive.google.com/drive/folders/11H0i9NS5dFvm2tP3rIVofXvq9aqGKZr2?usp=drive_link",
        "evidences": []
      },
      {
        "id": "ind-2-10",
        "code": "2-1-1-10",
        "standard": "بناء خبرات التعليم",
        "title": "تعزز المدرسة دافعية الأطفال للتعلم، والاستمتاع به.",
        "folderId": "1oBaRvbMvzlFmldKMgDwXliwsxN98HFsf",
        "folderUrl": "https://drive.google.com/drive/folders/1oBaRvbMvzlFmldKMgDwXliwsxN98HFsf?usp=drive_link",
        "evidences": []
      },
      {
        "id": "ind-2-11",
        "code": "2-2-1-1",
        "standard": "تقويم التعلم",
        "title": "تطبق المدرسة أساليب وأدوات تقويم متنوعة؛ للكشف عن مستويات أداء الأطفال المختلفة.",
        "folderId": "19oYVH2dl6g6xdVkWN3oj8WRJsKoFqv7P",
        "folderUrl": "https://drive.google.com/drive/folders/19oYVH2dl6g6xdVkWN3oj8WRJsKoFqv7P?usp=drive_link",
        "evidences": []
      },
      {
        "id": "ind-2-12",
        "code": "2-2-1-2",
        "standard": "تقويم التعلم",
        "title": "تطبق المدرسة أساليب وأدوات متنوعة لتقويم نواتج التعلم المستهدفة في مناهج التعليم.",
        "folderId": "13gO1e1uzAi8mTmuuzC7Dn5kbCn7hLbb7",
        "folderUrl": "https://drive.google.com/drive/folders/13gO1e1uzAi8mTmuuzC7Dn5kbCn7hLbb7?usp=drive_link",
        "evidences": []
      },
      {
        "id": "ind-2-13",
        "code": "2-2-1-3",
        "standard": "تقويم التعلم",
        "title": "تحلل المدرسة نتائج التقويم، وتوظفها في تحسين عمليات التعليم والتعلم والتقويم.",
        "folderId": "1hMuftBUK0Bn8aZ4XBWm8SQHlXH21BUje",
        "folderUrl": "https://drive.google.com/drive/folders/1hMuftBUK0Bn8aZ4XBWm8SQHlXH21BUje?usp=drive_link",
        "evidences": []
      },
      {
        "id": "ind-2-14",
        "code": "2-2-1-4",
        "standard": "تقويم التعلم",
        "title": "تقدم المدرسة التغذية الراجعة للأطفال وأولياء أمورهم، وتتابع تقدمهم بشكل مستمر.",
        "folderId": "1ypgxHjosRjb2CPdDziyUc5RN9536gUja",
        "folderUrl": "https://drive.google.com/drive/folders/1ypgxHjosRjb2CPdDziyUc5RN9536gUja?usp=drive_link",
        "evidences": []
      }
    ]
  },
  {
    "id": "learning-outcomes",
    "number": "3",
    "title": "3 - نواتج التعلم",
    "indicators": [
      {
        "id": "ind-3-1",
        "code": "3-2-1-1",
        "standard": "التطور الشخصي والصحي والإجتماعي",
        "title": "يُظهر الأطفال الاعتزاز بالقيم والهوية الوطنية.",
        "folderId": "1rLCOtHPZ5SoV_TBsaAq_uR1KiOPesvmE",
        "folderUrl": "https://drive.google.com/drive/folders/1rLCOtHPZ5SoV_TBsaAq_uR1KiOPesvmE?usp=drive_link",
        "evidences": []
      },
      {
        "id": "ind-3-2",
        "code": "3-2-1-2",
        "standard": "التطور الشخصي والصحي والإجتماعي",
        "title": "يُظهر الأطفال اتجاهات إيجابية نحو ذواتهم والأخرين.",
        "folderId": "1FFtXEJZz29fInpXG_Ukz_VYGktTRCI6a",
        "folderUrl": "https://drive.google.com/drive/folders/1FFtXEJZz29fInpXG_Ukz_VYGktTRCI6a?usp=drive_link",
        "evidences": []
      },
      {
        "id": "ind-3-3",
        "code": "3-2-1-3",
        "standard": "التطور الشخصي والصحي والإجتماعي",
        "title": "يُظهر الأطفال التزامًا بالممارسات الصحية السليمة.",
        "folderId": "1_FjP35NQPD-_QQ5Vl018f4j-KsYNYEOx",
        "folderUrl": "https://drive.google.com/drive/folders/1_FjP35NQPD-_QQ5Vl018f4j-KsYNYEOx?usp=drive_link",
        "evidences": []
      },
      {
        "id": "ind-3-4",
        "code": "3-2-1-4",
        "standard": "التطور الشخصي والصحي والإجتماعي",
        "title": "يلتزم الأطفال بقواعد السلوك والانضباط المدرسي.",
        "folderId": "1U6hAu8roQGZsq2MSw0NglnLiDlH2BaXL",
        "folderUrl": "https://drive.google.com/drive/folders/1U6hAu8roQGZsq2MSw0NglnLiDlH2BaXL?usp=drive_link",
        "evidences": []
      },
      {
        "id": "ind-3-5",
        "code": "3-2-1-5",
        "standard": "التطور الشخصي والصحي والإجتماعي",
        "title": "يُظهر الأطفال الاستقلالية والقدرة على التعلم الذاتي.",
        "folderId": "1h1LkZMvMaeemGaC0atDtIXQJJCmmqIim",
        "folderUrl": "https://drive.google.com/drive/folders/1h1LkZMvMaeemGaC0atDtIXQJJCmmqIim?usp=drive_link",
        "evidences": []
      },
      {
        "id": "ind-3-6",
        "code": "3-2-1-6",
        "standard": "التطور الشخصي والصحي والإجتماعي",
        "title": "يُظهر الأطفال اعتزازًا بثقافتهم واحترامًا للتنوع الثقافي في المجتمع.",
        "folderId": "15GF5DT4EC7Op5-M4hcBMBrFDzzm_baCZ",
        "folderUrl": "https://drive.google.com/drive/folders/15GF5DT4EC7Op5-M4hcBMBrFDzzm_baCZ?usp=drive_link",
        "evidences": []
      }
    ]
  },
  {
    "id": "school-environment",
    "number": "4",
    "title": "4 - البيئة المدرسية",
    "indicators": [
      {
        "id": "ind-4-1",
        "code": "4-1-1-1",
        "standard": "المبنى المدرسي",
        "title": "توفر المدرسة مبنى تعليمي يستوفي المواصفات والاشتراطات المعتمدة من حيث النوع والخدمات المساندة.",
        "folderId": "1pCzhd1jM7zk3SORJFYKN9EXDU5P4w6jR",
        "folderUrl": "https://drive.google.com/drive/folders/1pCzhd1jM7zk3SORJFYKN9EXDU5P4w6jR?usp=drive_link",
        "evidences": []
      },
      {
        "id": "ind-4-2",
        "code": "4-1-1-2",
        "standard": "المبنى المدرسي",
        "title": "تنظيم مبنى المدرسة ملائم لعدد الأطفال وخصائص المرحلة العمرية، ومنهم ذوو الإعاقة.",
        "folderId": "14rEv_JlSRi7xbljq1E3RH224SrrGCMlH",
        "folderUrl": "https://drive.google.com/drive/folders/14rEv_JlSRi7xbljq1E3RH224SrrGCMlH?usp=drive_link",
        "evidences": []
      },
      {
        "id": "ind-4-3",
        "code": "4-1-1-3",
        "standard": "المبنى المدرسي",
        "title": "تتوافر فصول ومعامل ملائمة للعملية التعليمية تلبي احتياجات الأطفال، ومنهم ذوو الإعاقة.",
        "folderId": "1II56T2nm0aoCGuDQbkdNE8n66EHhbIE4",
        "folderUrl": "https://drive.google.com/drive/folders/1II56T2nm0aoCGuDQbkdNE8n66EHhbIE4?usp=drive_link",
        "evidences": []
      },
      {
        "id": "ind-4-4",
        "code": "4-1-1-4",
        "standard": "المبنى المدرسي",
        "title": "تلبي المرافق والتجهيزات والخدمات المساندة احتياجات الأطفال، ومنهم ذوو الإعاقة.",
        "folderId": "1IdmJrUoANxUbSMOjDx-0UKxdMVFSiEP-",
        "folderUrl": "https://drive.google.com/drive/folders/1IdmJrUoANxUbSMOjDx-0UKxdMVFSiEP-?usp=drive_link",
        "evidences": []
      },
      {
        "id": "ind-4-5",
        "code": "4-2-1-1",
        "standard": "الأمن والسلامة",
        "title": "تتوافر في مبنى المدرسة ومرافقها جميع متطلبات الأمن والسلامة.",
        "folderId": "1GjFWkeuRx1rrbTQrqJqWvwydU40xG3d6",
        "folderUrl": "https://drive.google.com/drive/folders/1GjFWkeuRx1rrbTQrqJqWvwydU40xG3d6?usp=drive_link",
        "evidences": []
      },
      {
        "id": "ind-4-6",
        "code": "4-2-1-2",
        "standard": "الأمن والسلامة",
        "title": "تتابع المدرسة صيانة المبنى وجميع المرافق والتجهيزات بشكل دوري.",
        "folderId": "149_H_j8F5XkPJdT4woz83_O9XEuyJkcB",
        "folderUrl": "https://drive.google.com/drive/folders/149_H_j8F5XkPJdT4woz83_O9XEuyJkcB?usp=drive_link",
        "evidences": []
      },
      {
        "id": "ind-4-7",
        "code": "4-2-1-3",
        "standard": "الأمن والسلامة",
        "title": "تتابع المدرسة نظافة المبنى المدرسي وجميع المرافق بشكل مستمر.",
        "folderId": "1ZQ80vETAaRD_CfEchr9JWsPtC_7APREX",
        "folderUrl": "https://drive.google.com/drive/folders/1ZQ80vETAaRD_CfEchr9JWsPtC_7APREX?usp=drive_link",
        "evidences": []
      }
    ]
  }
];
