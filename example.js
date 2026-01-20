/**
 * html-transpose-js 사용 예제 (WebAssembly 버전)
 */

import { init, transpose } from './src/index.js';

// WebAssembly 모듈 로드 및 초기화
async function main() {
  try {
    // wasm-pack이 생성한 모듈 로드
    const wasmModule = await import('./pkg/html_transpose_wasm.js');
    await init(wasmModule);
    
    console.log('=== 예제 1: 기본 테이블 전치 ===\n');

    const example1 = `
<table>
  <tr><td>A</td><td>B</td></tr>
  <tr><td>C</td><td>D</td></tr>
</table>
`;

    console.log('원본:');
    console.log(example1);
    console.log('\n전치 후:');
    console.log(transpose(example1));

    console.log('\n=== 예제 2: rowspan 처리 ===\n');

    const example2 = `
<table>
  <tr><td rowspan="2">A</td><td>B</td></tr>
  <tr><td>C</td></tr>
</table>
`;

    console.log('원본:');
    console.log(example2);
    console.log('\n전치 후:');
    console.log(transpose(example2));

    console.log('\n=== 예제 3: 속성 보존 ===\n');

    const example3 = `
<table class="my-table" id="test">
  <tr><td class="cell">A</td><td>B</td></tr>
  <tr><td>C</td><td>D</td></tr>
</table>
`;

    console.log('원본:');
    console.log(example3);
    console.log('\n전치 후:');
    console.log(transpose(example3));
  } catch (error) {
    console.error('에러:', error.message);
    console.error('\n먼저 다음 명령어로 빌드하세요:');
    console.error('npm run build');
  }
}

main();
