//////////////////////////////////////////////
// @baseClass  : component
// @class : captureComponent
// Description : Componete de captura de un Form
// @author: El Fer Blocks
// Creation : 2023-08-31
// Update Date  :
/////////////////////////////////////////////
///////////////////////////////////////
// base class
///////////////////////////////////////

import { COMPONENT } from "@/classes/Component";

export class CAPTURECOMPONENT extends COMPONENT {
  // sw_when:boolean=false
  constructor() {
    super();
    this.prop.ValidOnRead = true;
    this.prop.Capture = true
    this.prop.Valid = false
    this.prop.updateKey = false
  }

  public async init(): Promise<void> {
    if (this.prop.updateKey == true)
      this.prop.ReadOnly = false
    else
      this.prop.ReadOnly = true

  }

  override async beforeWhen() {
    if (!this.prop.updateKey) // || !this.prop.First
      return
    await this.Form.beforeWhenComponent(ref(this))
  }

  override async when() {
    this.prop.Status = 'A'

    if (this.prop.updateKey) {
      this.Form.Recno = 0

    }
    return true
  }

  //////////////////////////////////
  // event valid
  // Solo os campos updateKey
  ///////////////////////////////////
  override async valid(mem?: {}) {

    this.Form.sw_update = true
    if (this.prop.ReadOnly || !this.prop.updateKey || !this.prop.Capture) {
      return true
    }

    this.prop.Valid = await this.Form.validKeyComponent(ref(this), mem);

    return this.prop.Valid;
  }

  async LostFocus() {
    let m = {}   // inicializamos m
    const RecordSource = this.Parent.prop.RecordSource
    // Si no es un registro nuevo o es solo lectura
    if (!RecordSource.key_pri || this.prop.ReadOnly)
      return

    const Record = await scatter(['key_pri'], RecordSource)
    if (this.Form.prop.key == 27 || (Record.key_pri && (this.Form.prop.key == 19 || this.Form.prop.key == 15 || this.Form.prop.key == 5))) {
      // si da un esc O flecha hacia atras
      return true

    } // End If 

    if (this.Form.bt_save.prop.Visible)
      return this.Form.bt_saveClick()

    return
  }   // Fin Procedure

}
