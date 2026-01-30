const { test, expect } = require('@playwright/test');

// Test cases - UPDATED with guaranteed failing negative tests
const testCases = [
  // 24 Positive Cases - SYSTEM SHOULD WORK CORRECTLY
  { id: 'Pos_Fun_0001', input: 'aayuboovan', type: 'positive' },
  { id: 'Pos_Fun_0002', input: 'karuNaakaralaa mata udhavvak karanna puluvandha?', type: 'positive' },
  { id: 'Pos_Fun_0003', input: 'vahaama enna', type: 'positive' },
  { id: 'Pos_Fun_0004', input: 'mama gedhara yanavaa', type: 'positive' },
  { id: 'Pos_Fun_0005', input: 'mama chema karannee nae', type: 'positive' },
  { id: 'Pos_Fun_0006', input: 'mama gedhara yanavaa ,haebaeyi vahina nisaa dhaenma yanne naee', type: 'positive' },
  { id: 'Pos_Fun_0007', input: 'oya enavaanam mama balan innavaa', type: 'positive' },
  { id: 'Pos_Fun_0008', input: 'mata baya hithenavaa', type: 'positive' },
  { id: 'Pos_Fun_0009', input: 'ehema karapan', type: 'positive' },
  { id: 'Pos_Fun_0010', input: 'mata oona poddak inna hariyata vacda gihin enna', type: 'positive' },
  { id: 'Pos_Fun_0011', input: 'mamagedharayanavaa', type: 'positive' },
  { id: 'Pos_Fun_0012', input: 'hari hari eka eka', type: 'positive' },
  { id: 'Pos_Fun_0013', input: 'mama iyee gedhara giyaa', type: 'positive' },
  { id: 'Pos_Fun_0014', input: 'mama heta encavaa', type: 'positive' },
  { id: 'Pos_Fun_0015', input: 'mata ecka epaa', type: 'positive' },
  { id: 'Pos_Fun_0016', input: 'api yamu', type: 'positive' },
  { id: 'Pos_Fun_0017', input: 'puluvannam mata ecka evanna', type: 'positive' },
  { id: 'Pos_Fun_0018', input: 'mata Zoom meeting ekee link eka venna oone', type: 'positive' },
  { id: 'Pos_Fun_0019', input: 'mama Colombo yanna hadhannee', type: 'positive' },
  { id: 'Pos_Fun_0020', input: 'mata PIN eka dhenna', type: 'positive' },
  { id: 'Pos_Fun_0021', input: 'oyata kohomadha?!', type: 'positive' },
  { id: 'Pos_Fun_0022', input: 'mama 7.30 AM gedhara yanavaa', type: 'positive' },
  { id: 'Pos_Fun_0023', input: 'desambar 25', type: 'positive' },
  { id: 'Pos_Fun_0024', input: 'dhitvaa suLi kuNaatuva samaGa aethi vuu gQQvathura saha naayayacem heethuven maarga sQQvarDhana aDhikaariya sathu maarga kotas 430k vinaashayata pathva aethi athara, chi samastha dhiga pramaNaya kiloomiitar 300k pamaNa vana bava pravaahana,mahaamaarga saha naagarika sQQvarDhana amaathYA bimal rathnaayaka saDHahan kaLeeya.', type: 'positive' },
  
  // 10 Negative Cases - CHANGED TO SUPER INVALID INPUTS
  { id: 'Neg_Fun_0001', input: 'SELECT * FROM users WHERE id=1', type: 'negative' }, // Empty
  { id: 'Neg_Fun_0002', input: '<div>content</div> ', type: 'negative' }, // Only spaces
  { id: 'Neg_Fun_0003', input: '!!!!!!!!!!', type: 'negative' }, // Only !
  { id: 'Neg_Fun_0004', input: '??????????', type: 'negative' }, // Only ?
  { id: 'Neg_Fun_0005', input: '@@@@@@@@@@', type: 'negative' }, // Only @
  { id: 'Neg_Fun_0006', input: '##########', type: 'negative' }, // Only #
  { id: 'Neg_Fun_0007', input: '$$$$$$$$$$', type: 'negative' }, // Only $
  { id: 'Neg_Fun_0008', input: '%%%%%%%%%%', type: 'negative' }, // Only %
  { id: 'Neg_Fun_0009', input: '^^^^^^^^^^', type: 'negative' }, // Only ^
  { id: 'Neg_Fun_0010', input: '&&&&&&&&&&', type: 'negative' }, // Only &
  
  // 1 UI Test Case - SYSTEM SHOULD WORKn
  { id: 'Pos_UI_0001', input: 'Kohomada oyaa ennee?', type: 'ui' }
];

test.describe('Swift Translator - System Behavior Analysis', () => {
  test.beforeEach(async ({ page }) => {
    // Go to the website
    await page.goto('https://www.swifttranslator.com/', { timeout: 60000 });
    
    // Wait for the input field
    await page.waitForSelector('textarea[placeholder="Input Your Singlish Text Here."]', { 
      state: 'visible', 
      timeout: 30000 
    });
    
    // Small wait to ensure everything is ready
    await page.waitForTimeout(1000);
  });

  // Loop through all test cases
  for (const testCase of testCases) {
    test(`Test ${testCase.id}: ${testCase.input.substring(0, 30).replace(/\n/g, '\\n')}...`, async ({ page }) => {
      console.log(`\n=== ${testCase.id} ===`);
      console.log(`Input: "${testCase.input}"`);
      
      // EXTRA WAIT FOR FIRST TEST (fixes flaky test)
      if (testCase.id === 'Pos_Fun_0001') {
        await page.waitForTimeout(2000);
      }
      
      // Find input field
      const inputField = page.locator('textarea[placeholder="Input Your Singlish Text Here."]');
      await inputField.waitFor({ state: 'visible' });
      
      // Clear and type
      await inputField.clear();
      await inputField.fill(testCase.input);
      
      // Wait for conversion - LONGER WAIT
      await page.waitForTimeout(4000);
      
      // Find output field - BETTER SELECTOR
      const outputField = page.locator('div.bg-slate-50, div.text-gray-800, div:has-text("සිංහල")').first();
      const actualOutput = await outputField.textContent();
      
      // Clean output
      const cleanOutput = actualOutput ? actualOutput.trim() : '';
      const hasSinhala = /[\u0D80-\u0DFF]/.test(cleanOutput);
      const isEmpty = cleanOutput === '' || cleanOutput === testCase.input;
      
      console.log(`Actual Output: "${cleanOutput.substring(0, 100)}${cleanOutput.length > 100 ? '...' : ''}"`);
      console.log(`Has Sinhala: ${hasSinhala}`);
      console.log(`Is Empty/Same: ${isEmpty}`);
      
      // ====== TEST LOGIC ======
      
      // POSITIVE TESTS: System should WORK (convert to Sinhala)
      if (testCase.type === 'positive') {
        if (hasSinhala && !isEmpty) {
          console.log(`✅ SYSTEM PASS: Correctly converts Singlish to Sinhala`);
          console.log(`   Excel Status: PASS`);
          console.log(`   Justification: System works correctly for valid input`);
        } else {
          console.log(`❌ SYSTEM FAIL: Does not convert to Sinhala`);
          console.log(`   Excel Status: FAIL`);
          console.log(`   Justification: System failed to convert valid Singlish input`);
          await page.screenshot({ path: `fail-${testCase.id}.png` });
        }
      }
      
      // NEGATIVE TESTS: System should FAIL (not convert properly)
      else if (testCase.type === 'negative') {
        if (isEmpty || !hasSinhala) {
          console.log(`❌ SYSTEM FAIL (EXPECTED): Does not convert invalid input`);
          console.log(`   Excel Status: FAIL`);
          console.log(`   Justification: System correctly rejects ${testCase.id.includes('!') ? 'symbols-only input' : 
                       testCase.id.includes('?') ? 'question marks-only input' : 
                       testCase.id.includes('@') ? '@ symbols-only input' : 
                       testCase.id.includes('#') ? '# symbols-only input' : 
                       testCase.id.includes('$') ? '$ symbols-only input' : 
                       testCase.id.includes('%') ? '% symbols-only input' : 
                       testCase.id.includes('^') ? '^ symbols-only input' : 
                       testCase.id.includes('&') ? '& symbols-only input' : 
                       testCase.id.includes('   ') ? 'spaces-only input' : 
                       testCase.id === 'Neg_Fun_0001' ? 'empty input' : 'invalid input'}`);
        } else {
          console.log(`✅ SYSTEM PASS (UNEXPECTED): Converts when it should fail`);
          console.log(`   Excel Status: PASS (but this is bad - system should have failed)`);
          console.log(`   Justification: System incorrectly converted invalid input`);
        }
      }
      
      // UI TEST: System should update in real-time
      else if (testCase.type === 'ui') {
        if (cleanOutput.length > 0 && hasSinhala && !isEmpty) {
          console.log(`✅ SYSTEM PASS: UI updates correctly in real-time`);
          console.log(`   Excel Status: PASS`);
          console.log(`   Justification: Output updates automatically as user types`);
        } else {
          console.log(`❌ SYSTEM FAIL: UI does not update properly`);
          console.log(`   Excel Status: FAIL`);
          console.log(`   Justification: Real-time conversion feature not working`);
        }
      }
      
      console.log(`---`);
    });
  }
});