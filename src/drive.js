const imagenes = {
  "video": "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20xmlns%3Axlink%3D%22http%3A%2F%2Fwww.w3.org%2F1999%2Fxlink%22%20version%3D%221.1%22%20class%3D%22has-solid%20%22%20viewBox%3D%220%200%2036%2036%22%20preserveAspectRatio%3D%22xMidYMid%20meet%22%20focusable%3D%22false%22%20role%3D%22img%22%20width%3D%2230%22%20height%3D%2230%22%20fill%3D%22currentColor%22%3E%3Cpath%20class%3D%22clr-i-outline%20clr-i-outline-path-1%22%20d%3D%22M8.07%2C31.6A2.07%2C2.07%2C0%2C0%2C1%2C6%2C29.53V6.32A2.07%2C2.07%2C0%2C0%2C1%2C9%2C4.47L32.21%2C16.08a2.07%2C2.07%2C0%2C0%2C1%2C0%2C3.7L9%2C31.38A2.06%2C2.06%2C0%2C0%2C1%2C8.07%2C31.6Zm0-25.34L8%2C6.32V29.53l.1.06L31.31%2C18a.06.06%2C0%2C0%2C0%2C0-.06Z%22%2F%3E%3Cpath%20class%3D%22clr-i-solid%20clr-i-solid-path-1%22%20d%3D%22M32.16%2C16.08%2C8.94%2C4.47A2.07%2C2.07%2C0%2C0%2C0%2C6%2C6.32V29.53a2.06%2C2.06%2C0%2C0%2C0%2C3%2C1.85L32.16%2C19.77a2.07%2C2.07%2C0%2C0%2C0%2C0-3.7Z%22%20style%3D%22display%3Anone%22%2F%3E%3C%2Fsvg%3E",
  "cuaderno": "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20xmlns%3Axlink%3D%22http%3A%2F%2Fwww.w3.org%2F1999%2Fxlink%22%20version%3D%221.1%22%20width%3D%2230%22%20height%3D%2230%22%20viewBox%3D%220%200%2016%2016%22%20class%3D%22octicon%20octicon-book%22%20aria-hidden%3D%22true%22%20fill%3D%22currentColor%22%3E%3Cpath%20fill-rule%3D%22evenodd%22%20d%3D%22M0%201.75A.75.75%200%2001.75%201h4.253c1.227%200%202.317.59%203%201.501A3.744%203.744%200%200111.006%201h4.245a.75.75%200%2001.75.75v10.5a.75.75%200%2001-.75.75h-4.507a2.25%202.25%200%2000-1.591.659l-.622.621a.75.75%200%2001-1.06%200l-.622-.621A2.25%202.25%200%20005.258%2013H.75a.75.75%200%2001-.75-.75V1.75zm8.755%203a2.25%202.25%200%20012.25-2.25H14.5v9h-3.757c-.71%200-1.4.201-1.992.572l.004-7.322zm-1.504%207.324l.004-5.073-.002-2.253A2.25%202.25%200%20005.003%202.5H1.5v9h3.757a3.75%203.75%200%20011.994.574z%22%2F%3E%3C%2Fsvg%3E",
  "descargar": "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2230%22%20height%3D%2230%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22%23ffffff%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%20class%3D%22feather%20feather-download%22%3E%3Cpath%20d%3D%22M21%2015v4a2%202%200%200%201-2%202H5a2%202%200%200%201-2-2v-4%22%2F%3E%3Cpolyline%20points%3D%227%2010%2012%2015%2017%2010%22%2F%3E%3Cline%20x1%3D%2212%22%20y1%3D%2215%22%20x2%3D%2212%22%20y2%3D%223%22%2F%3E%3C%2Fsvg%3E",
  "ver": "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20xmlns%3Axlink%3D%22http%3A%2F%2Fwww.w3.org%2F1999%2Fxlink%22%20version%3D%221.1%22%20class%3D%22has-solid%20%22%20viewBox%3D%220%200%2036%2036%22%20preserveAspectRatio%3D%22xMidYMid%20meet%22%20focusable%3D%22false%22%20role%3D%22img%22%20width%3D%2230%22%20height%3D%2230%22%20fill%3D%22%23ffffff%22%3E%3Cpath%20d%3D%22M33.62%2C17.53c-3.37-6.23-9.28-10-15.82-10S5.34%2C11.3%2C2%2C17.53L1.72%2C18l.26.48c3.37%2C6.23%2C9.28%2C10%2C15.82%2C10s12.46-3.72%2C15.82-10l.26-.48ZM17.8%2C26.43C12.17%2C26.43%2C7%2C23.29%2C4%2C18c3-5.29%2C8.17-8.43%2C13.8-8.43S28.54%2C12.72%2C31.59%2C18C28.54%2C23.29%2C23.42%2C26.43%2C17.8%2C26.43Z%22%20class%3D%22clr-i-outline%20clr-i-outline-path-1%22%2F%3E%3Cpath%20d%3D%22M18.09%2C11.17A6.86%2C6.86%2C0%2C1%2C0%2C25%2C18%2C6.86%2C6.86%2C0%2C0%2C0%2C18.09%2C11.17Zm0%2C11.72A4.86%2C4.86%2C0%2C1%2C1%2C23%2C18%2C4.87%2C4.87%2C0%2C0%2C1%2C18.09%2C22.89Z%22%20class%3D%22clr-i-outline%20clr-i-outline-path-2%22%2F%3E%3Cpath%20d%3D%22M33.62%2C17.53c-3.37-6.23-9.28-10-15.82-10S5.34%2C11.3%2C2%2C17.53L1.72%2C18l.26.48c3.37%2C6.23%2C9.28%2C10%2C15.82%2C10s12.46-3.72%2C15.82-10l.26-.48ZM17.8%2C26.43C12.17%2C26.43%2C7%2C23.29%2C4%2C18c3-5.29%2C8.17-8.43%2C13.8-8.43S28.54%2C12.72%2C31.59%2C18C28.54%2C23.29%2C23.42%2C26.43%2C17.8%2C26.43Z%22%20class%3D%22clr-i-solid%20clr-i-solid-path-1%22%20style%3D%22display%3Anone%22%2F%3E%3Ccircle%20cx%3D%2218.09%22%20cy%3D%2218.03%22%20r%3D%226.86%22%20class%3D%22clr-i-solid%20clr-i-solid-path-2%22%20style%3D%22display%3Anone%22%2F%3E%3C%2Fsvg%3E",
  "examen": "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20xmlns%3Axlink%3D%22http%3A%2F%2Fwww.w3.org%2F1999%2Fxlink%22%20version%3D%221.1%22%20class%3D%22can-badge%20can-alert%20has-solid%20%22%20viewBox%3D%220%200%2036%2036%22%20preserveAspectRatio%3D%22xMidYMid%20meet%22%20focusable%3D%22false%22%20role%3D%22img%22%20width%3D%2230%22%20height%3D%2230%22%20fill%3D%22currentColor%22%3E%3Cpath%20class%3D%22clr-i-outline%20clr-i-outline-path-1%22%20d%3D%22M21.89%2C4H7.83A1.88%2C1.88%2C0%2C0%2C0%2C6%2C5.91V30.09A1.88%2C1.88%2C0%2C0%2C0%2C7.83%2C32H28.17A1.88%2C1.88%2C0%2C0%2C0%2C30%2C30.09V11.92Zm-.3%2C2.49%2C6%2C5.9h-6ZM8%2C30V6H20v8h8V30Z%22%2F%3E%3Cpath%20class%3D%22clr-i-outline--badged%20clr-i-outline-path-1--badged%22%20d%3D%22M21.59%2C12.39V6.49l1.07%2C1a7.31%2C7.31%2C0%2C0%2C1%2C0-2.82L21.89%2C4H7.83A1.88%2C1.88%2C0%2C0%2C0%2C6%2C5.91V30.09A1.88%2C1.88%2C0%2C0%2C0%2C7.83%2C32H28.17A1.88%2C1.88%2C0%2C0%2C0%2C30%2C30.09V13.5a7.45%2C7.45%2C0%2C0%2C1-3.91-1.11ZM28%2C30H8V6H20v8h8Z%22%20style%3D%22display%3Anone%22%2F%3E%3Cpath%20class%3D%22clr-i-outline--alerted%20clr-i-outline-path-1--alerted%22%20d%3D%22M28%2C15.4V30H8V6H20V8.25l2.25-3.9L21.89%2C4H7.83A1.88%2C1.88%2C0%2C0%2C0%2C6%2C5.91V30.09A1.88%2C1.88%2C0%2C0%2C0%2C7.83%2C32H28.17A1.88%2C1.88%2C0%2C0%2C0%2C30%2C30.09V15.4Z%22%20style%3D%22display%3Anone%22%2F%3E%3Cpath%20class%3D%22clr-i-outline--alerted%20clr-i-outline-path-2--alerted%20clr-i-alert%22%20d%3D%22M26.85%2C1.14%2C21.13%2C11A1.28%2C1.28%2C0%2C0%2C0%2C22.23%2C13H33.68A1.28%2C1.28%2C0%2C0%2C0%2C34.78%2C11L29.06%2C1.14A1.28%2C1.28%2C0%2C0%2C0%2C26.85%2C1.14Z%22%20style%3D%22display%3Anone%22%2F%3E%3Cpath%20class%3D%22clr-i-solid%20clr-i-solid-path-1%22%20d%3D%22M21.89%2C4H7.83A1.88%2C1.88%2C0%2C0%2C0%2C6%2C5.91V30.09A1.88%2C1.88%2C0%2C0%2C0%2C7.83%2C32H28.17A1.88%2C1.88%2C0%2C0%2C0%2C30%2C30.09V11.92ZM21%2C13V5.84L28.3%2C13Z%22%20style%3D%22display%3Anone%22%2F%3E%3Cpath%20class%3D%22clr-i-solid--badged%20clr-i-solid-path-1--badged%22%20d%3D%22M27.25%2C13H21V5.84l1.64%2C1.6a7.25%2C7.25%2C0%2C0%2C1%2C0-2.74L21.89%2C4H7.83A1.88%2C1.88%2C0%2C0%2C0%2C6%2C5.91V30.09A1.88%2C1.88%2C0%2C0%2C0%2C7.83%2C32H28.17A1.88%2C1.88%2C0%2C0%2C0%2C30%2C30.09V13.5A7.47%2C7.47%2C0%2C0%2C1%2C27.25%2C13Z%22%20style%3D%22display%3Anone%22%2F%3E%3Cpath%20class%3D%22clr-i-solid--alerted%20clr-i-solid-path-1--alerted%22%20d%3D%22M22.2%2C15.4c-2%2C0-3.7-1.6-3.7-3.6c0-0.7%2C0.2-1.3%2C0.5-1.9l3.2-5.5L21.9%2C4H7.8C6.8%2C4%2C6%2C4.9%2C6%2C5.9v24.2c0%2C1%2C0.8%2C1.9%2C1.8%2C1.9h20.3c1%2C0%2C1.8-0.9%2C1.8-1.9V15.4H22.2z%22%20style%3D%22display%3Anone%22%2F%3E%3Cpath%20class%3D%22clr-i-solid--alerted%20clr-i-solid-path-2--alerted%20clr-i-alert%22%20d%3D%22M26.9%2C1.1L21.1%2C11c-0.4%2C0.6-0.2%2C1.4%2C0.3%2C1.8c0.2%2C0.2%2C0.5%2C0.2%2C0.8%2C0.2h11.5c0.7%2C0%2C1.3-0.5%2C1.3-1.2c0-0.3-0.1-0.5-0.2-0.8l-5.7-9.9c-0.4-0.6-1.1-0.8-1.8-0.5C27.1%2C0.8%2C27%2C1%2C26.9%2C1.1z%22%20style%3D%22display%3Anone%22%2F%3E%3Ccircle%20class%3D%22clr-i-outline--badged%20clr-i-outline-path-2--badged%20clr-i-badge%22%20cx%3D%2230%22%20cy%3D%226%22%20r%3D%225%22%20style%3D%22display%3Anone%22%2F%3E%3Ccircle%20class%3D%22clr-i-solid--badged%20clr-i-solid-path-2--badged%20clr-i-badge%22%20cx%3D%2230%22%20cy%3D%226%22%20r%3D%225%22%20style%3D%22display%3Anone%22%2F%3E%3C%2Fsvg%3E",
  "libro": "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20xmlns%3Axlink%3D%22http%3A%2F%2Fwww.w3.org%2F1999%2Fxlink%22%20version%3D%221.1%22%20class%3D%22has-solid%20%22%20viewBox%3D%220%200%2036%2036%22%20preserveAspectRatio%3D%22xMidYMid%20meet%22%20focusable%3D%22false%22%20role%3D%22img%22%20width%3D%2230%22%20height%3D%2230%22%20fill%3D%22currentColor%22%3E%3Crect%20class%3D%22clr-i-outline%20clr-i-outline-path-1%22%20x%3D%2210%22%20y%3D%225.2%22%20width%3D%2218%22%20height%3D%221.55%22%2F%3E%3Crect%20class%3D%22clr-i-solid%20clr-i-solid-path-1%22%20x%3D%2210%22%20y%3D%225.2%22%20width%3D%2218%22%20height%3D%221.55%22%20style%3D%22display%3Anone%22%2F%3E%3Cpath%20class%3D%22clr-i-outline%20clr-i-outline-path-2%22%20d%3D%22M29%2C8H9.86A1.89%2C1.89%2C0%2C0%2C1%2C8%2C6%2C2%2C2%2C0%2C0%2C1%2C9.86%2C4H29a1%2C1%2C0%2C0%2C0%2C0-2H9.86A4%2C4%2C0%2C0%2C0%2C6%2C6a4.14%2C4.14%2C0%2C0%2C0%2C0%2C.49%2C1%2C1%2C0%2C0%2C0%2C0%2C.24V30a4%2C4%2C0%2C0%2C0%2C3.86%2C4H29a1%2C1%2C0%2C0%2C0%2C1-1V9.25s0-.06%2C0-.09%2C0-.06%2C0-.09A1.07%2C1.07%2C0%2C0%2C0%2C29%2C8ZM28%2C32H9.86A2%2C2%2C0%2C0%2C1%2C8%2C30V9.55A3.63%2C3.63%2C0%2C0%2C0%2C9.86%2C10H28Z%22%2F%3E%3Cpath%20class%3D%22clr-i-solid%20clr-i-solid-path-2%22%20d%3D%22M29%2C8H9.86A1.89%2C1.89%2C0%2C0%2C1%2C8%2C6%2C2%2C2%2C0%2C0%2C1%2C9.86%2C4H29a1%2C1%2C0%2C1%2C0%2C0-2H9.86A4%2C4%2C0%2C0%2C0%2C6%2C6a4.14%2C4.14%2C0%2C0%2C0%2C0%2C.49%2C1%2C1%2C0%2C0%2C0%2C0%2C.24V30a4%2C4%2C0%2C0%2C0%2C3.86%2C4H29a1%2C1%2C0%2C0%2C0%2C1-1V9.25s0-.06%2C0-.09%2C0-.06%2C0-.09A1.07%2C1.07%2C0%2C0%2C0%2C29%2C8Z%22%20style%3D%22display%3Anone%22%2F%3E%3C%2Fsvg%3E"
}
const datos_clases = {
  "total": 24,
  "links_ver": [
    "https://drive.google.com/file/d/1nggDgBZRTyrWDo1cMRgcBts7wvNeRBHQ/view?usp=drivesdk",
    "https://drive.google.com/file/d/1Td415XNEKuMDf1MJZPoZQ-9Y38-geaHe/view?usp=drivesdk",
    "https://drive.google.com/file/d/17PNN1MgWA9CHjdhyCv5T_AHWxdW2zMGn/view?usp=drivesdk",
    "https://drive.google.com/file/d/10r9SeBcOsGKLwjBVV2gitDVYQjx1DxNj/view?usp=drivesdk",
    "https://drive.google.com/file/d/1wqbXn5Dt4jxKIUv4Qx7xOg5nP0PyrwoR/view?usp=drivesdk",
    "https://drive.google.com/file/d/1xzma403No51XOmhn-LwTv6Flm4FtkrPv/view?usp=drivesdk",
    "https://drive.google.com/file/d/1x5Do4nFlBngj2hYuY6oXdt1MnejV3X_d/view?usp=drivesdk",
    "https://drive.google.com/file/d/1IEsBaYcQ3xmymRyuPztPf8cLUJXmChj2/view?usp=drivesdk",
    "https://drive.google.com/file/d/1h5AY-KPdxk2dktG6rN1ZArl8jzEMvSKO/view?usp=drivesdk",
    "https://drive.google.com/file/d/1skvBrgnRJalGT8LTs1Yw4gS1rlUF4dds/view?usp=drivesdk",
    "https://drive.google.com/file/d/1ZJkzUUs2fKhfDd075nElY-43nlumn6im/view?usp=drivesdk",
    "https://drive.google.com/file/d/1U8IiE_Ep5j4sbtPBxFoSHQESqSXhOxkE/view?usp=drivesdk",
    "https://drive.google.com/file/d/1ino3U-IuME6tasHFAv3V6pug8_wmSvxV/view?usp=drivesdk",
    "https://drive.google.com/file/d/1AnL6dL-dt0uqXZjzTR4OOTyQsq1SFgoc/view?usp=drivesdk",
    "https://drive.google.com/file/d/1SiaQo1HC6sTYsaQju9cZrMqfg69l0k4r/view?usp=drivesdk",
    "https://drive.google.com/file/d/1EDizU3kqAz38dQpeaiUtvrt93w-6UI2w/view?usp=drivesdk",
    "https://drive.google.com/file/d/1Hdt2gdxx-tSpMvlrNtnu7Sa5guPnOAE_/view?usp=drivesdk",
    "https://drive.google.com/file/d/1OcuGpeeEWdVeVrxB23rye4vg8KCT_vHD/view?usp=drivesdk",
    "https://drive.google.com/file/d/1vavFDA6VyGcedXJ1qYDj_Bezt_JVpJx9/view?usp=drivesdk",
    "https://drive.google.com/file/d/1LX0u-JHYcYPyE2WwWimBJ77sYSsh_v4Q/view?usp=drivesdk",
    "https://drive.google.com/file/d/1zplSYtt-iAuAcPa-U7R-B-ZTK0LT3827/view?usp=drivesdk",
    "https://drive.google.com/file/d/13yXuHFHrjGiqZuyLWBR2QOAxxfrDvznw/view?usp=drivesdk",
    "https://drive.google.com/file/d/1ppNqLfmfwfsC4wUAaTduWYHhzkirCj4p/view?usp=drivesdk",
    "https://drive.google.com/file/d/1fHmWzf-U5AFWj3UHAdunAZ7e9HDcY62V/view?usp=drivesdk"
  ],
  "links_descargar": [
    "https://drive.google.com/uc?export=download&id=1nggDgBZRTyrWDo1cMRgcBts7wvNeRBHQ",
    "https://drive.google.com/uc?export=download&id=1Td415XNEKuMDf1MJZPoZQ-9Y38-geaHe",
    "https://drive.google.com/uc?export=download&id=17PNN1MgWA9CHjdhyCv5T_AHWxdW2zMGn",
    "https://drive.google.com/uc?export=download&id=10r9SeBcOsGKLwjBVV2gitDVYQjx1DxNj",
    "https://drive.google.com/uc?export=download&id=1wqbXn5Dt4jxKIUv4Qx7xOg5nP0PyrwoR",
    "https://drive.google.com/uc?export=download&id=1xzma403No51XOmhn-LwTv6Flm4FtkrPv",
    "https://drive.google.com/uc?export=download&id=1x5Do4nFlBngj2hYuY6oXdt1MnejV3X_d",
    "https://drive.google.com/uc?export=download&id=1IEsBaYcQ3xmymRyuPztPf8cLUJXmChj2",
    "https://drive.google.com/uc?export=download&id=1h5AY-KPdxk2dktG6rN1ZArl8jzEMvSKO",
    "https://drive.google.com/uc?export=download&id=1skvBrgnRJalGT8LTs1Yw4gS1rlUF4dds",
    "https://drive.google.com/uc?export=download&id=1ZJkzUUs2fKhfDd075nElY-43nlumn6im",
    "https://drive.google.com/uc?export=download&id=1U8IiE_Ep5j4sbtPBxFoSHQESqSXhOxkE",
    "https://drive.google.com/uc?export=download&id=1ino3U-IuME6tasHFAv3V6pug8_wmSvxV",
    "https://drive.google.com/uc?export=download&id=1AnL6dL-dt0uqXZjzTR4OOTyQsq1SFgoc",
    "https://drive.google.com/uc?export=download&id=1SiaQo1HC6sTYsaQju9cZrMqfg69l0k4r",
    "https://drive.google.com/uc?export=download&id=1EDizU3kqAz38dQpeaiUtvrt93w-6UI2w",
    "https://drive.google.com/uc?export=download&id=1Hdt2gdxx-tSpMvlrNtnu7Sa5guPnOAE_",
    "https://drive.google.com/uc?export=download&id=1OcuGpeeEWdVeVrxB23rye4vg8KCT_vHD",
    "https://drive.google.com/uc?export=download&id=1vavFDA6VyGcedXJ1qYDj_Bezt_JVpJx9",
    "https://drive.google.com/uc?export=download&id=1LX0u-JHYcYPyE2WwWimBJ77sYSsh_v4Q",
    "https://drive.google.com/uc?export=download&id=1zplSYtt-iAuAcPa-U7R-B-ZTK0LT3827",
    "https://drive.google.com/uc?export=download&id=13yXuHFHrjGiqZuyLWBR2QOAxxfrDvznw",
    "https://drive.google.com/uc?export=download&id=1ppNqLfmfwfsC4wUAaTduWYHhzkirCj4p",
    "https://drive.google.com/uc?export=download&id=1fHmWzf-U5AFWj3UHAdunAZ7e9HDcY62V"
  ]
};

const datos_examenes = {
  "parciales": [
    {
      "nombre": "Parcial_I",
      "archivos": [
        {
          "ver": "https://drive.google.com/file/d/18N_6zLr9RuPJgx_xRuK0cHEvr0zJKKqt/view?usp=drivesdk",
          "descargar": "https://drive.google.com/uc?export=download&id=18N_6zLr9RuPJgx_xRuK0cHEvr0zJKKqt"
        },
        {
          "ver": "https://drive.google.com/file/d/1xnJ8tnBDOEjZdNhlM3meNO4_73hAPrc0/view?usp=drivesdk",
          "descargar": "https://drive.google.com/uc?export=download&id=1xnJ8tnBDOEjZdNhlM3meNO4_73hAPrc0"
        }
      ]
    },
    {
      "nombre": "Parcial_II",
      "archivos": [
        {
          "ver": "https://drive.google.com/file/d/1ZHRhGeGMegEFjr7UK8r4XF-wmClTlhZA/view?usp=drivesdk",
          "descargar": "https://drive.google.com/uc?export=download&id=1ZHRhGeGMegEFjr7UK8r4XF-wmClTlhZA"
        },
        {
          "ver": "https://drive.google.com/file/d/1LKQv9l-gnh_CQ0fZPMmw6nx96c1ApxlH/view?usp=drivesdk",
          "descargar": "https://drive.google.com/uc?export=download&id=1LKQv9l-gnh_CQ0fZPMmw6nx96c1ApxlH"
        },
        {
          "ver": "https://drive.google.com/file/d/1YNm7UyC9uIv0Fl2utEhXKwZzpTczBVN2/view?usp=drivesdk",
          "descargar": "https://drive.google.com/uc?export=download&id=1YNm7UyC9uIv0Fl2utEhXKwZzpTczBVN2"
        },
        {
          "ver": "https://drive.google.com/file/d/10gK3fetb12EOXSPPoWxD5I0_nGZ1dO0U/view?usp=drivesdk",
          "descargar": "https://drive.google.com/uc?export=download&id=10gK3fetb12EOXSPPoWxD5I0_nGZ1dO0U"
        },
        {
          "ver": "https://drive.google.com/file/d/1MoEWZW1KKU1uKrmmg3VnapU47Y4FTVqD/view?usp=drivesdk",
          "descargar": "https://drive.google.com/uc?export=download&id=1MoEWZW1KKU1uKrmmg3VnapU47Y4FTVqD"
        },
        {
          "ver": "https://drive.google.com/file/d/1XAKQAgLnntd-kFRPWt8MIchcYctYnkuc/view?usp=drivesdk",
          "descargar": "https://drive.google.com/uc?export=download&id=1XAKQAgLnntd-kFRPWt8MIchcYctYnkuc"
        },
        {
          "ver": "https://drive.google.com/file/d/1X3GrVbeSH6L_dk2af4l4X-ISwk2yrtRo/view?usp=drivesdk",
          "descargar": "https://drive.google.com/uc?export=download&id=1X3GrVbeSH6L_dk2af4l4X-ISwk2yrtRo"
        }
      ]
    },
    {
      "nombre": "Parcial_III",
      "archivos": [
        {
          "ver": "https://drive.google.com/file/d/1FlUgrX6Fkp0OhDNAU2JKs2VnAzbY_mHz/view?usp=drivesdk",
          "descargar": "https://drive.google.com/uc?export=download&id=1FlUgrX6Fkp0OhDNAU2JKs2VnAzbY_mHz"
        },
        {
          "ver": "https://drive.google.com/file/d/1nRpfFJNhFYqoN7UMeApKtI-PVxTKPySG/view?usp=drivesdk",
          "descargar": "https://drive.google.com/uc?export=download&id=1nRpfFJNhFYqoN7UMeApKtI-PVxTKPySG"
        },
        {
          "ver": "https://drive.google.com/file/d/1xU53noIjhHxEM7_6OKJxGaQJqAA5fIcY/view?usp=drivesdk",
          "descargar": "https://drive.google.com/uc?export=download&id=1xU53noIjhHxEM7_6OKJxGaQJqAA5fIcY"
        },
        {
          "ver": "https://drive.google.com/file/d/1TDPnl_w85rWJwy7gVElhxIoT4Oe0jVfi/view?usp=drivesdk",
          "descargar": "https://drive.google.com/uc?export=download&id=1TDPnl_w85rWJwy7gVElhxIoT4Oe0jVfi"
        },
        {
          "ver": "https://drive.google.com/file/d/1m-dBWEMkogXpNtfbP2BEHHZ7wOJAtzon/view?usp=drivesdk",
          "descargar": "https://drive.google.com/uc?export=download&id=1m-dBWEMkogXpNtfbP2BEHHZ7wOJAtzon"
        }
      ]
    }
  ]
};


const datos_libros = {
  "libros": [
    {
      "titulo": "Cuadernillo 1",
      "ver": "https://drive.google.com/file/d/17us3Zf0Byd77XiTdwdEbrDzj-WzYir3g/view?usp=drivesdk",
      "descargar": "https://drive.google.com/uc?export=download&id=17us3Zf0Byd77XiTdwdEbrDzj-WzYir3g"
    },
    {
      "titulo": "Cuadernillo 2",
      "ver": "https://drive.google.com/file/d/1Q8WDtZC8quYZ26yYjwUE1s-QPhdtbBNL/view?usp=drivesdk",
      "descargar": "https://drive.google.com/uc?export=download&id=1Q8WDtZC8quYZ26yYjwUE1s-QPhdtbBNL"
    },
    {
      "titulo": "Cuadernillo 3",
      "ver": "https://drive.google.com/file/d/1VIRg5b2glu3OnW3XMNnKPFH5VCrYmyHC/view?usp=drivesdk",
      "descargar": "https://drive.google.com/uc?export=download&id=1VIRg5b2glu3OnW3XMNnKPFH5VCrYmyHC"
    },
    {
      "titulo": "Cuadernillo 4",
      "ver": "https://drive.google.com/file/d/1lQZULQdpLiknot3o4_oKRBmjbNOKd-Hi/view?usp=drivesdk",
      "descargar": "https://drive.google.com/uc?export=download&id=1lQZULQdpLiknot3o4_oKRBmjbNOKd-Hi"
    },
    {
      "titulo": "Cuadernillo 5",
      "ver": "https://drive.google.com/file/d/1Zw9qzJ8HDs__Q0UbbIjITdWBQQBiUKDy/view?usp=drivesdk",
      "descargar": "https://drive.google.com/uc?export=download&id=1Zw9qzJ8HDs__Q0UbbIjITdWBQQBiUKDy"
    },
    {
      "titulo": "Cuadernillo 6",
      "ver": "https://drive.google.com/file/d/19MeRLDHp7noZXs-MceRjKBbMHg8xxcTT/view?usp=drivesdk",
      "descargar": "https://drive.google.com/uc?export=download&id=19MeRLDHp7noZXs-MceRjKBbMHg8xxcTT"
    },
    {
      "titulo": "Cuadernillo 7",
      "ver": "https://drive.google.com/file/d/1X9_AowfCnqT1YBI4k6g_EnKXdShtIa-5/view?usp=drivesdk",
      "descargar": "https://drive.google.com/uc?export=download&id=1X9_AowfCnqT1YBI4k6g_EnKXdShtIa-5"
    },
    {
      "titulo": "Cuadernillo 8",
      "ver": "https://drive.google.com/file/d/1LvGPI1Kq-7w1pcHNI3xK_uVQ9Pq3vftr/view?usp=drivesdk",
      "descargar": "https://drive.google.com/uc?export=download&id=1LvGPI1Kq-7w1pcHNI3xK_uVQ9Pq3vftr"
    },
    {
      "titulo": "Interacción Eléctrica",
      "ver": "https://drive.google.com/file/d/1_pKxxJKVv_-n5zR56rev5h-cbmr3toUD/view?usp=drivesdk",
      "descargar": "https://drive.google.com/uc?export=download&id=1_pKxxJKVv_-n5zR56rev5h-cbmr3toUD"
    },
    {
      "titulo": "Campo magnético",
      "ver": "https://drive.google.com/file/d/1tB8eXwRplO5rliSplINn1fPz6vgEd72b/view?usp=drivesdk",
      "descargar": "https://drive.google.com/uc?export=download&id=1tB8eXwRplO5rliSplINn1fPz6vgEd72b"
    },
    {
      "titulo": "Douglas Giancoli",
      "ver": "https://drive.google.com/file/d/1GtMfAPPl7ZjnK2eEUSk8uf31scfV0ASF/view?usp=drivesdk",
      "descargar": "https://drive.google.com/uc?export=download&id=1GtMfAPPl7ZjnK2eEUSk8uf31scfV0ASF"
    },
    {
      "titulo": "Resnick Halliday",
      "ver": "https://drive.google.com/file/d/1pDZ4U7zJB14Xz2DJ1A4nYojhcRKLzIL4/view?usp=drivesdk",
      "descargar": "https://drive.google.com/uc?export=download&id=1pDZ4U7zJB14Xz2DJ1A4nYojhcRKLzIL4"
    },
    {
      "titulo": "Problemas magnetismo",
      "ver": "https://drive.google.com/file/d/1DvIAHSLLkwHk4sCb9tSHiZlskhwFS7iR/view?usp=drivesdk",
      "descargar": "https://drive.google.com/uc?export=download&id=1DvIAHSLLkwHk4sCb9tSHiZlskhwFS7iR"
    },
    {
      "titulo": "Serway",
      "ver": "https://drive.google.com/file/d/1NhLs08UnUpIjIZlf5JYFQ8BJIuR7Lrij/view?usp=drivesdk",
      "descargar": "https://drive.google.com/uc?export=download&id=1NhLs08UnUpIjIZlf5JYFQ8BJIuR7Lrij"
    },
    {
      "titulo": "Capacitancia Eléctrica",
      "ver": "https://drive.google.com/file/d/1wV934-nZrqMts4CWhf0LNXqvuoH0VPWN/view?usp=drivesdk",
      "descargar": "https://drive.google.com/uc?export=download&id=1wV934-nZrqMts4CWhf0LNXqvuoH0VPWN"
    },
    {
      "titulo": "Inductancia Eléctrica",
      "ver": "https://drive.google.com/file/d/1HJk8AUyd2KUD87B89KLnkNmdEbXUKHpE/view?usp=drivesdk",
      "descargar": "https://drive.google.com/uc?export=download&id=1HJk8AUyd2KUD87B89KLnkNmdEbXUKHpE"
    },
    {
      "titulo": "Resistencia - Circuitos R y RC",
      "ver": "https://drive.google.com/file/d/1BgZJnicXdCk8NX1VzJUQjbTQDyOPEZwb/view?usp=drivesdk",
      "descargar": "https://drive.google.com/uc?export=download&id=1BgZJnicXdCk8NX1VzJUQjbTQDyOPEZwb"
    }
  ]
};
