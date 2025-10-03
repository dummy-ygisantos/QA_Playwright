export const url = "https://marmelab.com/react-admin-demo/";
export const credentials = {
    username:       "admin",
    password:       "pass123"
}

export const login_paths = {
    txt_username:           '//*[@id=":r0:"]',
    txt_password:           '//*[@id=":r2:"]',
    btn_submit:             '//*[@id="root"]/div/div/form/div/button'
}

export const navigation_paths = {
    btn_customer:           '//a[@href="#/customers"]',

}

export const layout_paths = {
    btn_refresh:            '//button[@aria-label="Refresh"]',
    loading_icon:           '//div[span[contains(@class,"MuiCircularProgress-root")]]',
    customer_created_toast: '//*[@id="root"]/div[2]/div',
}

export const customer_paths = {
    btn_create:             '//a[@aria-label="Create"]',
    txt_firstname:          '//input[@name="first_name"]',
    txt_lastname:           '//input[@name="last_name"]',
    txt_email:              '//input[@name="email"]',
    txt_birthday:           '//input[@name="birthday"]',
    txt_address:            '//textarea[@name="address"]',
    txt_city:               '//input[@name="city"]',
    txt_state:              '//input[@name="stateAbbr"]',
    txt_zipcode:            '//input[@name="zipcode"]',
    txt_password:           '//input[@name="password"]',
    txt_password_confirm:   '//input[@name="confirm_password"]',
    btn_save:               '//button[@aria-label="Save"]',
}

export const customer_table_row_path = '//*[@id="main-content"]/div/div[1]/div[2]/div/div[2]/table/tbody/tr';
export function row_customer_table(index) {
    return `${customer_table_row_path}[${index}]`
}

// Scenario
// navigate
// customers
// create
// lagay input
// save
// validate

// update
// validate

// remove
// validate