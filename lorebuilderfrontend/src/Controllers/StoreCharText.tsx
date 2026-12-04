import store from '../Redux/store'
import { AccountHomeStore } from '../Types/HomeTypes';

export type EquipmentObject = {
    equipmentType: string,
    equipmentValue: Array<string>
};

export default function StoreCharText (textType : string, text : string, equipmentObject?: EquipmentObject, accountObject? : AccountHomeStore) {
    const state = store.getState();
    console.log(accountObject)
    switch (textType) {

        // Login
        case '/login':
            store.dispatch({
                type: "/login",
                payload: {
                    account: {
                        ...accountObject
                    }
                }
            })
            break;
        
        // Logout
        case '/logout':
            store.dispatch({
                type: "/logout",
                payload: {
                    account: {
                        ...accountObject
                    }
                }
            })
            break;
            
        // First Page
        case '/origins/present':
            store.dispatch({
                type: 'char/editOrigins',
                payload: {
                    origins: {
                        ...state.char.origins,
                        present: text  
                    }
                }
            })
            break;
            
        case '/attributes/physicalInfo':
                store.dispatch({
                    type: 'char/editAttributes',
                    payload: {
                        attributes : {
                            ...state.char.attributes,
                            physicalInfo : text
                        }
                    }
                })
                
            break;

        // Second Page
        case '/attributes/personality':
            store.dispatch({
                type: 'char/editAttributes',
                payload: {
                    attributes: {
                        ...state.char.attributes,
                        personality : text
                    }
                }
            })
            break;

        case '/origins/past':
            store.dispatch({
                type: 'char/editOrigins',
                payload: {
                    origins: {
                        ...state.char.origins,
                        past : text
                    }
                }
            });
            break;

        // Third Page
        case '/attributes/skills':
            store.dispatch({
                type: 'char/editAttributes',
                payload: {
                    attributes: {
                        ...state.char.attributes,
                        skills : text
                    }
                }
            }) 
            break;

        case '/attributes/magic':
            store.dispatch({
                type: 'char/editAttributes',
                payload: {
                    attributes: {
                        ...state.char.attributes,
                        magic : text
                    }
                }
            }) 
            break;
        
        case '/attributes/strength':
            store.dispatch({
                type: 'char/editAttributes',
                payload: {
                    attributes: {
                        ...state.char.attributes,
                        strength : text
                    }
                }
            }) 
            break;
        
            // 4th Page
            // text
        case "/attributes/equipment":
            if (equipmentObject != undefined) {
                const uuid = equipmentObject.equipmentValue[0];
                const name = equipmentObject.equipmentValue[1];
                const desc = equipmentObject.equipmentValue[2];
                const imgPath = equipmentObject.equipmentValue[3] ?? null;

                // Accessories
                if (equipmentObject.equipmentType == "accessories") {
                    const hm : Map<string, Array<string>> = store.getState().char.attributes.equipment.accessories;
                    
                    if (uuid == "none") {
                        hm.set(text, [name, desc, imgPath]);
                    } else {
                        // Adding and Editing
                        if (text == "edit")
                        hm.set(uuid, [name, desc, imgPath]);

                        // Deleting
                        else if (text == "delete") {
                            hm.delete(uuid);
                        }                        
                    }

                    // Add Handler for duplicate Accessory Name
                    store.dispatch({
                        type: "char/editAttributes",
                        payload: {
                            attributes: {
                                equipment: {
                                    ...state.char.attributes.equipment,
                                    accessories: hm
                                }
                            }
                        }
                    })
                }

                // Weapons and Armors
                else {
                    const isMainhand = equipmentObject.equipmentType == "mainhand";
                    const isOffhand = equipmentObject.equipmentType == "offhand";
                    const hm : Map<string, Array<string>> = isMainhand
                    ? store.getState().char.attributes.equipment.weaponMainHand
                    : store.getState().char.attributes.equipment.weaponOffHand;

                    if (uuid == "none") {
                        hm.set(text, [name, desc, imgPath]);
                    } else {
                        // Adding and Editing
                        if (text == "edit")
                        hm.set(uuid, [name, desc, imgPath]);

                        // Deleting
                        else if (text == "delete") {
                            hm.delete(uuid);
                        }                        
                    }

                    if (isMainhand) {
                        store.dispatch({
                            type: "char/editAttributes",
                            payload: {
                                attributes: {
                                    equipment: {
                                        ...state.char.attributes.equipment,
                                        weaponMainHand: hm 
                                    }
                                }
                            }
                        })
                        }
                    else if (isOffhand) {
                        store.dispatch({
                            type: "char/editAttributes",
                            payload: {
                                attributes: {
                                    equipment: {
                                        ...state.char.attributes.equipment,
                                        weaponOffHand: hm 
                                        }
                                    }
                                }
                            })
                        }
                    
                    // Armor
                    else {
                        store.dispatch({
                            type: "char/editAttributes",
                            payload: {
                                attributes: {
                                    equipment: {
                                        ...state.char.attributes.equipment,
                                        equipmentObject
                                        }
                                    }
                                }
                            })
                        }
                    }
                }
            break;
    }
}