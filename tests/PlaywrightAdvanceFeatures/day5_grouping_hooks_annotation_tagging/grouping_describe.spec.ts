import { test, expect } from '@playwright/test';


test.describe('Group1', async () => {

    test('Test1', async () => {
        console.log(" this is Test1 ......")
    });


    test('Test2', async () => {
        console.log(" this is Test2 ......")
    });

})
//----------------------------------------------------------------------------------------------------------
test.describe('Group2', async () => {

    test('Test3', async () => {
        console.log(" this is Test3 ......")
    });


    test('Test4', async () => {
        console.log(" this is Test4 ......")
    });

})

//--------------------------------------------------------------------------------------------------------------

//Nested Groups // Nested describe blocks=If you have multiple describe block and want to make it to one group then use it
//---------------------------------------
test.describe('E-Commerce', () => {

    test.describe('Login to app', () => {

        test('Valid login check', async () => {
            console.log(" this is Test1 ......")
        });

        test('Invalid login check', async () => {
            console.log(" this is Test2 ......")
        });
    });

    test.describe('Cart', () => {
        test('Add item to cart', async () => {
            console.log(" this is Test3 ......")
        });

        test('Remove item from cart', async () => {
            console.log(" this is Test4 ......")
        });
    });

});

//------------------------------------------------------------------------------------------------------------------------------------------------------------------------
//Serial mode
//-----------
test.describe.serial('Another Group', async () => {

    test('Test1', async () => {
        console.log(" this is Test1 ......")
    });


    test('Test2', async () => {
        console.log(" this is Test2 ......")
    });

})




