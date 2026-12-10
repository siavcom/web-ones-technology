//////////////////////////////////////////////
// Clase : bt_gen_inidices
// @author: Fernando Cuadras Angulo
// Creacion : Sep/2022
/////////////////////////////////////////////

export class bt_gen_indices extends IMGBUTTON {
  constructor() {
    super();

    this.prop.BaseClass = "imgButton";
    this.prop.Position = "footer";
    this.prop.Visible = false;

    this.prop.ToolTipText = "Generate/Update SQL-Server indexes";
    this.prop.Capture = false;
    this.prop.Image = "/Iconos/svg/key.svg";
    this.style.width = "79px";
  } // Fin constructor

  // public click = async () => {
  async click() {
    if (Public.value.nem_pge.trim() == 'EMPRESA DEMO')
      return


    if (this.prop.Disabled) return;
    this.prop.Disabled = true;

    await this.Form.bt_aceptar.grabaDatos("vi_cap_comeind");
    const indices = await this.Form.db.localAlaSql(
      "select nom_ind from vi_cap_comeind"
    );

    for (let i = 0; i < indices.length; i++) {
      if (
        (await MessageBox(
          "Geneneramos el indice " +
          indices[i].nom_ind +
          " en SQL Server de la tabla :" +
          this.Form.nom_tab.prop.Value,
          4,
          ""
        )) == 6
      ) {
        const error = await genIndices(
          this.Form.nom_tab.prop.Value,
          indices[i].nom_ind
        );
        if (error.length)
          console.error(
            "Error al generar/regenerar indices de la tabla:" +
            this.Form.nom_tab.prop.Value
          );
      }
    }
    this.Form.grid_indices.prop.Visible = true;
    this.prop.Disabled = false;

    return;
  }
}
