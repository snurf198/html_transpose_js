use wasm_bindgen::prelude::*;
use html_transpose::transpose as rust_transpose;

/// HTML 테이블을 전치합니다.
/// 
/// # Arguments
/// 
/// * `html` - HTML 테이블 문자열 (<table> 요소 포함)
/// 
/// # Returns
/// 
/// 전치된 HTML 테이블 문자열
/// 
/// # Errors
/// 
/// 테이블이 없거나 파싱에 실패하면 에러를 반환합니다.
/// wasm-bindgen이 Result<String, String>을 JavaScript에서
/// Ok(String) -> string 반환, Err(String) -> 예외 throw로 변환합니다.
#[wasm_bindgen]
pub fn transpose(html: &str) -> Result<String, String> {
    rust_transpose(html)
        .map_err(|e| format!("Transpose error: {}", e))
}
