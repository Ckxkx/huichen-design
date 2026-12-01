# 复刻提示词 + 代码示例：Timeline Today

原图是一张 iOS 时间轴 App 首页截图（测试用 AI 生成图，非真实 App 截图）。以下复刻已替换配图和文案，只保留结构。

## 一、直接能用的复刻提示词

```
Recreate this UI as a clean, original design with the same structure but new text and placeholder images.

Platform: iOS
Screen size: 390 by 844
Layout, top to bottom: large title Today with an orange date pill on the same row, a grey rounded search bar, a vertical orange timeline line on the left with dots, three white rounded cards in a single column, a bottom tab bar with four items
Colours: background #FAFAFA, surface #FFFFFF, primary text #1A1A1A, secondary text #6B6B6B, accent #E8833A, accent light #FFE5CC, search background #EDEDED, border #EEEEEE
Type: title 34 Bold, card title 19 Bold, meta 14 Regular, tab label 12 Regular
Spacing: base 16, card padding 16, corner radius card 20, search 16, thumbnail 14
Components: date pill, search bar, timeline card with 72x72 thumbnail, title, time and location meta, bottom tab bar
Interactions: tap a card to expand details, tap a tab to switch selected state, tap the heart to like, tap search to focus
Style: minimal, warm, Apple-like, soft shadows, generous white space
Do not copy any logo, photo, or brand text. Use placeholder shapes and neutral labels.
```

## 二、HTML + Tailwind 示例

```html
<div class="min-h-screen bg-[#FAFAFA] px-5 pt-6" style="--accent:#E8833A">
  <header class="flex items-end justify-between">
    <h1 class="text-[34px] font-bold text-[#1A1A1A]">Today</h1>
    <span class="rounded-full bg-[#FFE5CC] px-3 py-1 text-[13px] text-[#8C5A26]">Wed, Oct 9 · Today</span>
  </header>
  <input class="mt-4 w-full rounded-2xl bg-[#EDEDED] px-4 py-3" placeholder="Search events..." />
  <main class="mt-6 space-y-4 border-l-2 border-[#E8833A] pl-5">
    <article class="rounded-[20px] bg-white p-4 shadow-sm flex gap-3">
      <div class="h-[72px] w-[72px] rounded-[14px] bg-[#FBDDB8]"></div>
      <div>
        <h2 class="text-[19px] font-bold">Morning Run</h2>
        <p class="text-sm text-[#6B6B6B]">7:30 AM · Central Park</p>
      </div>
    </article>
  </main>
</div>
```

把 `--accent`、`bg-[#FAFAFA]`、`rounded-[20px]` 这三个地方换掉，整套配色和圆角就跟着变。

## 三、SwiftUI 示例（给锦瑟 / iOS 用）

```swift
struct TodayView: View {
    var body: some View {
        ScrollView {
            VStack(alignment: .leading, spacing: 16) {
                HStack(alignment: .bottom) {
                    Text("Today").font(.system(size: 34, weight: .bold))
                    Spacer()
                    Text("Wed, Oct 9 · Today")
                        .font(.system(size: 13))
                        .padding(.horizontal, 12).padding(.vertical, 6)
                        .background(Color(hex: "FFE5CC")).cornerRadius(16)
                }
                TextField("Search events...", text: .constant(""))
                    .padding().background(Color(hex: "EDEDED")).cornerRadius(16)
                ForEach(events) { event in
                    HStack(spacing: 14) {
                        RoundedRectangle(cornerRadius: 14)
                            .fill(Color(hex: "FBDDB8"))
                            .frame(width: 72, height: 72)
                        VStack(alignment: .leading, spacing: 6) {
                            Text(event.title).font(.system(size: 19, weight: .bold))
                            Text(event.meta).font(.system(size: 14)).foregroundColor(.gray)
                        }
                        Spacer()
                    }
                    .padding(16).background(Color.white).cornerRadius(20)
                    .shadow(color: .black.opacity(0.06), radius: 8, y: 2)
                }
            }.padding(.horizontal, 20)
        }.background(Color(hex: "FAFAFA"))
    }
}
```

## 四、给 Figma AI 的一句话提示词

```
Design a minimal iOS timeline home screen, 390 by 844, white background, large Today title with an orange date pill, grey search bar, vertical orange timeline with three white rounded cards each with a square thumbnail, title and time-location meta, and a four-item bottom tab bar.
```

## 五、这次改了什么（和原图的区别）

- 配图全部换成纯色占位块，没有复制原图里的山、咖啡、书本插画
- 文案只保留结构示例，换成自己的事件时直接改文字即可
- 主色保留暖橙 #E8833A，但可以在 HTML 编辑页里一键换成别的颜色
- 底部 Tab 和卡片交互是新加的，原图是静态截图，没有交互
