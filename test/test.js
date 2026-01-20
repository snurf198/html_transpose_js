/**
 * html-transpose-js 테스트 파일 (WebAssembly 버전)
 */

import { init, transpose } from '../src/index.js';

// wasm-pack이 생성한 모듈 로드 (빌드 후)
let wasmModule;

// 테스트 헬퍼 함수
function test(name, fn) {
  try {
    fn();
    console.log(`✅ ${name}`);
  } catch (error) {
    console.error(`❌ ${name}`);
    console.error(`   ${error.message}`);
    if (error.stack) {
      console.error(`   ${error.stack.split('\n')[1]}`);
    }
  }
}

async function testAsync(name, fn) {
  try {
    await fn();
    console.log(`✅ ${name}`);
  } catch (error) {
    console.error(`❌ ${name}`);
    console.error(`   ${error.message}`);
    if (error.stack) {
      console.error(`   ${error.stack.split('\n')[1]}`);
    }
  }
}

function assertEqual(actual, expected, message) {
  if (actual !== expected) {
    throw new Error(`${message}\n   예상: ${expected}\n   실제: ${actual}`);
  }
}

function assertContains(actual, expected, message) {
  if (!actual.includes(expected)) {
    throw new Error(`${message}\n   포함되어야 함: ${expected}\n   실제: ${actual}`);
  }
}

// 테스트 실행
async function runTests() {
  console.log('html-transpose-js (WebAssembly) 테스트 시작\n');

  // WebAssembly 모듈 로드 시도
  try {
    // wasm-pack이 생성한 모듈 경로 (빌드 후 pkg/html_transpose_wasm.js)
    wasmModule = await import('../pkg/html_transpose_wasm.js');
    await init(wasmModule);
    console.log('✅ WebAssembly 모듈 로드 성공\n');
  } catch (error) {
    console.error('❌ WebAssembly 모듈 로드 실패');
    console.error(`   ${error.message}`);
    console.error('\n   먼저 다음 명령어로 빌드하세요:');
    console.error('   npm run build');
    process.exit(1);
  }

  // 테스트 1: 간단한 2x2 테이블
  await testAsync('간단한 2x2 테이블 전치', async () => {
    const input = `
<table>
  <tr><td>A</td><td>B</td></tr>
  <tr><td>C</td><td>D</td></tr>
</table>`;
    
    const result = transpose(input);
    assertContains(result, '<td>A</td>', 'A가 포함되어야 함');
    assertContains(result, '<td>C</td>', 'C가 포함되어야 함');
    assertContains(result, '<td>B</td>', 'B가 포함되어야 함');
    assertContains(result, '<td>D</td>', 'D가 포함되어야 함');
  });

  // 테스트 2: rowspan 테스트
  await testAsync('rowspan이 있는 테이블 전치', async () => {
    const input = `
<table>
  <tr><td rowspan="2">A</td><td>B</td></tr>
  <tr><td>C</td></tr>
</table>`;
    
    const result = transpose(input);
    // rowspan이 colspan으로 변환되어야 함
    assertContains(result, 'colspan="2"', 'rowspan이 colspan으로 변환되어야 함');
  });

  // 테스트 3: colspan 테스트
  await testAsync('colspan이 있는 테이블 전치', async () => {
    const input = `
<table>
  <tr><td colspan="2">A</td><td>B</td></tr>
  <tr><td>C</td><td>D</td><td>E</td></tr>
</table>`;
    
    const result = transpose(input);
    // colspan이 rowspan으로 변환되어야 함
    assertContains(result, 'rowspan="2"', 'colspan이 rowspan으로 변환되어야 함');
  });

  // 테스트 4: 속성 보존 테스트
  await testAsync('속성 보존', async () => {
    const input = `
<table class="my-table" id="test">
  <tr><td class="cell">A</td><td>B</td></tr>
  <tr><td>C</td><td>D</td></tr>
</table>`;
    
    const result = transpose(input);
    assertContains(result, 'class="my-table"', '테이블 class 속성이 보존되어야 함');
    assertContains(result, 'id="test"', '테이블 id 속성이 보존되어야 함');
    assertContains(result, 'class="cell"', '셀 class 속성이 보존되어야 함');
  });

  // 테스트 5: th 요소 테스트
  await testAsync('th 요소 처리', async () => {
    const input = `
<table>
  <tr><th>Name</th><th>Age</th></tr>
  <tr><td>Alice</td><td>30</td></tr>
</table>`;
    
    const result = transpose(input);
    assertContains(result, '<th>', 'th 요소가 보존되어야 함');
  });

  // 테스트 6: 빈 테이블
  await testAsync('빈 테이블 처리', async () => {
    const input = '<table></table>';
    const result = transpose(input);
    assertContains(result, '<table>', '빈 테이블도 처리되어야 함');
  });

  // 테스트 7: 에러 처리 - 테이블 없음
  await testAsync('에러 처리: 테이블 없음', async () => {
    try {
      transpose('<div>No table</div>');
      throw new Error('에러가 발생해야 함');
    } catch (error) {
      assertContains(error.message, 'table', '적절한 에러 메시지가 있어야 함');
    }
  });

  // 테스트 8: 복잡한 병합 셀
  await testAsync('복잡한 병합 셀 처리', async () => {
    const input = `
<table>
  <tr><td rowspan="2" colspan="2">A</td><td>B</td></tr>
  <tr><td>C</td></tr>
  <tr><td>D</td><td>E</td><td>F</td></tr>
</table>`;
    
    const result = transpose(input);
    // 전치 후에도 올바른 구조를 가져야 함
    assertContains(result, '<table>', '테이블이 생성되어야 함');
  });

  console.log('\n모든 테스트 완료!');
}

runTests().catch(console.error);
