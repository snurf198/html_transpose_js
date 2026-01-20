# html-transpose-js

Rust의 [html_transpose](https://crates.io/crates/html_transpose) 크레이트를 WebAssembly로 컴파일하여 JavaScript에서 사용할 수 있도록 한 라이브러리입니다.

HTML 테이블의 행과 열을 전치(transpose)하면서 병합된 셀(`rowspan`, `colspan`), 속성, 구조를 올바르게 처리합니다.

## 주요 기능

- ✅ **테이블 전치**: HTML 테이블의 행과 열을 교환
- ✅ **병합 셀 지원**: `rowspan`과 `colspan` 속성을 올바르게 처리 (자동으로 교환)
- ✅ **속성 보존**: 테이블과 셀의 모든 속성을 유지
- ✅ **HTML 이스케이핑**: HTML 특수 문자를 올바르게 처리
- ✅ **에러 처리**: 잘못된 입력에 대한 명확한 에러 메시지
- ✅ **브라우저 및 Node.js 지원**: 브라우저와 Node.js 환경 모두에서 동작

## 사전 요구사항

- Rust (최신 안정 버전)
- wasm-pack: `cargo install wasm-pack`

## 설치

```bash
# 프로젝트 클론 후
npm install

# WebAssembly 빌드
npm run build
```

## 사용법

### 브라우저 환경

```javascript
import init, { transpose } from 'html-transpose-js';
import wasmModule from 'html-transpose-js/wasm';

// WebAssembly 모듈 초기화
await init(wasmModule);

const htmlTable = `
<table>
  <tr><td>A</td><td>B</td></tr>
  <tr><td>C</td><td>D</td></tr>
</table>
`;

try {
  const transposed = transpose(htmlTable);
  console.log(transposed);
} catch (error) {
  console.error('Error:', error.message);
}
```

### Node.js 환경

```javascript
import init, { transpose } from 'html-transpose-js';
import wasmModule from 'html-transpose-js/wasm';

// WebAssembly 모듈 초기화
await init(wasmModule);

const htmlTable = `
<table>
  <tr><td>A</td><td>B</td></tr>
  <tr><td>C</td><td>D</td></tr>
</table>
`;

const transposed = transpose(htmlTable);
console.log(transposed);
```

## API

### `init(wasmModule: Object | string): Promise<void>`

WebAssembly 모듈을 초기화합니다.

**매개변수:**
- `wasmModule`: WebAssembly 모듈 객체 또는 모듈 경로

### `transpose(html: string): string`

HTML 테이블 문자열을 전치합니다.

**매개변수:**
- `html`: HTML 테이블을 포함한 문자열 (`<table>` 요소 포함)

**반환값:**
- 전치된 HTML 테이블 문자열

**에러:**
- WebAssembly 모듈이 초기화되지 않았으면 에러를 던집니다
- `table` 요소가 없으면 에러를 던집니다
- HTML 파싱에 실패하면 에러를 던집니다

## 예제

### 기본 전치

**입력:**
```html
<table>
  <tr><td>A</td><td>B</td></tr>
  <tr><td>C</td><td>D</td></tr>
</table>
```

**출력:**
```html
<table>
  <tr><td>A</td><td>C</td></tr>
  <tr><td>B</td><td>D</td></tr>
</table>
```

### rowspan 처리

**입력:**
```html
<table>
  <tr><td rowspan="2">A</td><td>B</td></tr>
  <tr><td>C</td></tr>
</table>
```

**출력:**
```html
<table>
  <tr><td colspan="2">A</td></tr>
  <tr><td>B</td><td>C</td></tr>
</table>
```

### 속성 보존

**입력:**
```html
<table class="my-table" id="test">
  <tr><td class="cell">A</td><td>B</td></tr>
  <tr><td>C</td><td>D</td></tr>
</table>
```

**출력:**
```html
<table class="my-table" id="test">
  <tr><td class="cell">A</td><td>C</td></tr>
  <tr><td>B</td><td>D</td></tr>
</table>
```

## 빌드

```bash
# WebAssembly 빌드 (브라우저용)
npm run build

# Node.js용 빌드
npm run build:nodejs

# 번들러용 빌드 (webpack, rollup 등)
npm run build:bundler
```

## 구현 세부사항

이 라이브러리는 Rust의 `html_transpose` 크레이트를 WebAssembly로 컴파일하여 사용합니다:

1. **Rust 코드**: `src/lib.rs`에서 `html_transpose` 크레이트를 래핑
2. **WebAssembly 컴파일**: `wasm-pack`을 사용하여 WebAssembly로 컴파일
3. **JavaScript 어댑터**: `src/index.js`에서 WebAssembly 모듈을 초기화하고 사용
4. **원본 Rust 로직**: Rust의 `html_transpose` 크레이트가 모든 전치 로직을 처리

## 테스트

```bash
npm test
```

## 라이선스

MIT

## 원본 크레이트

이 라이브러리는 Rust의 [html_transpose](https://crates.io/crates/html_transpose) 크레이트를 JavaScript로 포팅한 것입니다.
