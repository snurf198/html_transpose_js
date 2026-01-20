# 빌드 가이드

## 사전 요구사항

1. **Rust 설치**
   ```bash
   curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh
   ```

2. **wasm-pack 설치**
   ```bash
   cargo install wasm-pack
   ```

3. **wasm32 타겟 추가**
   ```bash
   rustup target add wasm32-unknown-unknown
   ```

## 빌드

### 브라우저용 빌드

```bash
npm run build
```

이 명령어는 `wasm-pack build --target web --out-dir pkg`를 실행하여 브라우저에서 직접 사용할 수 있는 WebAssembly 모듈을 생성합니다.

### Node.js용 빌드

```bash
npm run build:nodejs
```

이 명령어는 `wasm-pack build --target nodejs --out-dir pkg-node`를 실행하여 Node.js 환경에서 사용할 수 있는 모듈을 생성합니다.

### 번들러용 빌드 (webpack, rollup 등)

```bash
npm run build:bundler
```

이 명령어는 `wasm-pack build --target bundler --out-dir pkg-bundler`를 실행하여 번들러에서 사용할 수 있는 모듈을 생성합니다.

## 빌드 결과

빌드가 완료되면 다음 파일들이 생성됩니다:

- `pkg/html_transpose_wasm.js` - JavaScript 래퍼
- `pkg/html_transpose_wasm_bg.wasm` - WebAssembly 바이너리
- `pkg/html_transpose_wasm_bg.wasm.d.ts` - TypeScript 타입 정의
- `pkg/html_transpose_wasm.d.ts` - TypeScript 타입 정의

## 사용

빌드 후에는 다음과 같이 사용할 수 있습니다:

```javascript
import init, { transpose } from './src/index.js';
import wasmModule from './pkg/html_transpose_wasm.js';

await init(wasmModule);
const result = transpose('<table>...</table>');
```
