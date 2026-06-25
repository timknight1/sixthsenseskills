#!/bin/bash

# validate-js.sh
# Batch validate JavaScript files using node --check
# Usage: ./validate-js.sh [directory|file]

set -e

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Counters
total=0
passed=0
failed=0

echo "🔍 JavaScript Validation Tool"
echo "=============================="
echo ""

# Function to validate a single file
validate_file() {
  local file="$1"
  total=$((total + 1))
  
  echo -n "Checking: $file ... "
  
  if node --check "$file" 2>/dev/null; then
    echo -e "${GREEN}✓ PASSED${NC}"
    passed=$((passed + 1))
    return 0
  else
    echo -e "${RED}✗ FAILED${NC}"
    failed=$((failed + 1))
    echo -e "${YELLOW}Error details:${NC}"
    node --check "$file" 2>&1 | sed 's/^/  /'
    echo ""
    return 1
  fi
}

# Main logic
if [ $# -eq 0 ]; then
  echo "Usage: $0 <file.js|directory>"
  echo ""
  echo "Examples:"
  echo "  $0 app.js              # Validate single file"
  echo "  $0 src/                # Validate all .js files in directory"
  echo "  $0 .                   # Validate all .js files in current directory"
  exit 1
fi

TARGET="$1"

# Check if target exists
if [ ! -e "$TARGET" ]; then
  echo -e "${RED}Error: '$TARGET' does not exist${NC}"
  exit 1
fi

# If it's a file, validate it
if [ -f "$TARGET" ]; then
  if [[ "$TARGET" == *.js ]]; then
    validate_file "$TARGET"
  else
    echo -e "${YELLOW}Warning: '$TARGET' is not a .js file${NC}"
    exit 1
  fi
  
# If it's a directory, find and validate all .js files
elif [ -d "$TARGET" ]; then
  echo "Scanning directory: $TARGET"
  echo ""
  
  # Find all .js files, excluding node_modules and common build directories
  while IFS= read -r -d '' file; do
    validate_file "$file"
  done < <(find "$TARGET" -type f -name "*.js" \
    -not -path "*/node_modules/*" \
    -not -path "*/dist/*" \
    -not -path "*/build/*" \
    -not -path "*/.git/*" \
    -print0)
  
  if [ $total -eq 0 ]; then
    echo -e "${YELLOW}No .js files found in '$TARGET'${NC}"
    exit 0
  fi
fi

# Summary
echo ""
echo "=============================="
echo "Summary:"
echo -e "  Total files: $total"
echo -e "  ${GREEN}Passed: $passed${NC}"
if [ $failed -gt 0 ]; then
  echo -e "  ${RED}Failed: $failed${NC}"
else
  echo -e "  Failed: $failed"
fi
echo ""

# Exit with error if any failed
if [ $failed -gt 0 ]; then
  echo -e "${RED}❌ Validation failed. Fix errors before deploying.${NC}"
  exit 1
else
  echo -e "${GREEN}✅ All files passed validation!${NC}"
  exit 0
fi
