/**
 * html-transpose-js
 * Rust의 html_transpose 크레이트를 WebAssembly로 컴파일하여 사용하는 라이브러리
 * 
 * HTML 테이블의 행과 열을 전치(transpose)하면서 병합된 셀(rowspan, colspan),
 * 속성, 구조를 올바르게 처리합니다.
 */

let wasmModule = null;
let wasmTranspose = null;

/**
 * WebAssembly 모듈을 초기화합니다.
 * @param {Object|string} wasm - WebAssembly 모듈 또는 모듈 경로
 * @returns {Promise<void>}
 */
export async function init(wasm) {
  if (wasmModule) {
    return; // 이미 초기화됨
  }

  let wasmModuleInstance;
  
  if (typeof wasm === 'string') {
    // 경로로부터 로드
    wasmModuleInstance = await import(wasm);
  } else {
    // 직접 모듈 객체 사용
    wasmModuleInstance = wasm;
  }

  // wasm-bindgen이 생성한 모듈 구조에 따라 조정
  // wasm-pack은 default export로 init 함수를 제공
  if (wasmModuleInstance.default) {
    wasmModule = await wasmModuleInstance.default();
  } else if (wasmModuleInstance.init) {
    wasmModule = await wasmModuleInstance.init();
  } else {
    // 이미 초기화된 모듈인 경우
    wasmModule = wasmModuleInstance;
  }

  // transpose 함수 추출
  // wasm-bindgen이 생성한 함수는 직접 export됨
  if (wasmModule.transpose) {
    wasmTranspose = wasmModule.transpose;
  } else if (wasmModuleInstance.transpose) {
    wasmTranspose = wasmModuleInstance.transpose;
  } else {
    throw new Error('transpose function not found in WebAssembly module. Make sure the module is properly built with wasm-pack.');
  }
}

/**
 * HTML 테이블을 전치합니다.
 * @param {string} html - HTML 테이블 문자열 (<table> 요소 포함)
 * @returns {string} 전치된 HTML 테이블 문자열
 * @throws {Error} WebAssembly 모듈이 초기화되지 않았거나 전치 실패 시
 */
export function transpose(html) {
  if (!wasmTranspose) {
    throw new Error('WebAssembly module not initialized. Call init() first.');
  }

  try {
    // wasm-bindgen이 Result<String, String>을 처리:
    // - Ok(String) -> string 반환
    // - Err(String) -> 예외 throw
    return wasmTranspose(html);
  } catch (error) {
    // Rust에서 반환된 에러를 JavaScript Error로 변환
    throw new Error(`Transpose failed: ${error.message || error}`);
  }
}

/**
 * 동기적으로 WebAssembly 모듈을 초기화합니다 (이미 로드된 경우).
 * @param {Object} wasmModule - 초기화된 WebAssembly 모듈
 */
export function initSync(wasmModule) {
  if (wasmModule && wasmModule.transpose) {
    wasmTranspose = wasmModule.transpose;
    wasmModule = wasmModule;
  } else {
    throw new Error('Invalid WebAssembly module');
  }
}

// 기본 내보내기
export default { transpose, init, initSync };
