//PRINCIPE TEST AVEC AAA


// CODE COULEUR TEST :

// RUN : JAUNE => CHARGEMENT 

// FAIL : ROUGE => ECHEC 

// PASS : VERTE => OKEY 

//expect => vérification avec jest 

//plusieur test avec describe exemple

// import { addition } from "./addition";

// describe("fonction addition", () => {

//   test("2 + 3 = 5", () => {
//     expect(addition(2,3)).toBe(5);
//   });

//   test("1 + 1 = 2", () => {
//     expect(addition(1,1)).toBe(2);
//   });

//   test("5 + 5 = 10", () => {
//     expect(addition(5,5)).toBe(10);
//   });

// });

import { addition } from "./function";

//A - ARANGEMENT (MISE EN PLACE DES VALUER)

//A - ACTION (CALCUL)

//A - ASSERTION (VERIFICATION)

test("Test l' addition 2 + 3", () => {
  //ARRAGEMENT
  const a = 1;
  const b = 3;

  // ACTION APPEL DU FOCNTION
  const result = addition(a, b);

  //ASSERTION
  expect(result).toBe(4);
});  
