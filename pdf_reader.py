#!/usr/bin/env python3
"""
PDF Reader Utility for BabyNutri Guide
Supports multiple PDF libraries for reading PDF content
"""

import sys
import os

def read_pdf_with_pypdf2(file_path):
    """Read PDF using PyPDF2 library"""
    try:
        import PyPDF2
        
        with open(file_path, 'rb') as file:
            pdf_reader = PyPDF2.PdfReader(file)
            text = ""
            
            for page_num in range(len(pdf_reader.pages)):
                page = pdf_reader.pages[page_num]
                text += page.extract_text() + "\n"
            
            return text
    except ImportError:
        return None
    except Exception as e:
        print(f"Error reading PDF with PyPDF2: {e}")
        return None

def read_pdf_with_pdfplumber(file_path):
    """Read PDF using pdfplumber library"""
    try:
        import pdfplumber
        
        text = ""
        with pdfplumber.open(file_path) as pdf:
            for page in pdf.pages:
                page_text = page.extract_text()
                if page_text:
                    text += page_text + "\n"
        
        return text
    except ImportError:
        return None
    except Exception as e:
        print(f"Error reading PDF with pdfplumber: {e}")
        return None

def read_pdf_with_pymupdf(file_path):
    """Read PDF using PyMuPDF (fitz) library"""
    try:
        import fitz  # PyMuPDF
        
        text = ""
        pdf_document = fitz.open(file_path)
        
        for page_num in range(pdf_document.page_count):
            page = pdf_document[page_num]
            text += page.get_text() + "\n"
        
        pdf_document.close()
        return text
    except ImportError:
        return None
    except Exception as e:
        print(f"Error reading PDF with PyMuPDF: {e}")
        return None

def read_pdf(file_path):
    """
    Try to read PDF using available libraries in order of preference:
    1. pdfplumber (best for complex layouts)
    2. PyMuPDF (fastest)
    3. PyPDF2 (most basic)
    """
    
    if not os.path.exists(file_path):
        print(f"Error: File '{file_path}' not found.")
        return None
    
    if not file_path.lower().endswith('.pdf'):
        print(f"Error: '{file_path}' is not a PDF file.")
        return None
    
    print(f"Reading PDF: {file_path}")
    
    # Try pdfplumber first (best for tables and complex layouts)
    text = read_pdf_with_pdfplumber(file_path)
    if text:
        print("✓ Successfully read PDF using pdfplumber")
        return text
    
    # Try PyMuPDF second (fastest)
    text = read_pdf_with_pymupdf(file_path)
    if text:
        print("✓ Successfully read PDF using PyMuPDF")
        return text
    
    # Try PyPDF2 last (most basic but reliable)
    text = read_pdf_with_pypdf2(file_path)
    if text:
        print("✓ Successfully read PDF using PyPDF2")
        return text
    
    print("✗ Failed to read PDF with any available library")
    print("Available libraries:")
    
    try:
        import pdfplumber
        print("  - pdfplumber: ✓ Available")
    except ImportError:
        print("  - pdfplumber: ✗ Not installed")
    
    try:
        import fitz
        print("  - PyMuPDF: ✓ Available")
    except ImportError:
        print("  - PyMuPDF: ✗ Not installed")
    
    try:
        import PyPDF2
        print("  - PyPDF2: ✓ Available")
    except ImportError:
        print("  - PyPDF2: ✗ Not installed")
    
    return None

def save_extracted_text(text, output_file):
    """Save extracted text to a file"""
    try:
        with open(output_file, 'w', encoding='utf-8') as f:
            f.write(text)
        print(f"✓ Text saved to: {output_file}")
        return True
    except Exception as e:
        print(f"Error saving text: {e}")
        return False

if __name__ == "__main__":
    if len(sys.argv) < 2:
        print("Usage: python pdf_reader.py <pdf_file_path> [output_file.txt]")
        print("Example: python pdf_reader.py ../literature/KSA_arabic.pdf extracted_text.txt")
        sys.exit(1)
    
    pdf_file = sys.argv[1]
    output_file = sys.argv[2] if len(sys.argv) > 2 else "extracted_text.txt"
    
    # Read the PDF
    extracted_text = read_pdf(pdf_file)
    
    if extracted_text:
        print(f"\n✓ Successfully extracted {len(extracted_text)} characters")
        
        # Save to file
        if save_extracted_text(extracted_text, output_file):
            print(f"\n📄 PDF content has been extracted and saved to '{output_file}'")
            print("You can now share this text file content for analysis.")
        
        # Show preview of extracted text
        print("\n--- Preview (first 500 characters) ---")
        print(extracted_text[:500] + "..." if len(extracted_text) > 500 else extracted_text)
    else:
        print("\n❌ Failed to extract text from PDF")
        print("\nTo install required libraries, run:")
        print("pip install pdfplumber PyPDF2 pymupdf")