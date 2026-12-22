// JavaScript Document
var GrdGen = null;
var GrdMim = null;
//var curGrd = null;

// selectec rowNo & columnId
var RowNo = null;
var ColNo = null;

// for baens
var GridBean = "";						// grid ids & grid lables|fields	
var BeanArray = "";						// complete table, fields, properties
var LabelBean = ""						// form lable of the lablesfields

var FormObj = "";
var XmlFile = "" ;
var xmlFileArray =new Array();
var dictFile  ="";

var oldValue = ""						// oldValue = when cell opened for editing
var exeQryFlag =0;
var Flag =0;

var tabObj = null;
function doOnLoad()
{
	
	FormObj  = document.getElementById('configuration_prm_gen_frm');	
	XmlFile  = "../../config/GEN/configuration_prm_gen_frm.xml";
	dictFile = "../../config/english_DICT.xml";	

	BeanArray = createFormBean("",XmlFile,"T");
	GridBean = createFormBean("",XmlFile,"G");
	LabelBean = createFormBean(dictFile,XmlFile,"L");

	var colW = "0,0,250,140,500,0,0,0,0,0,0,0,0,0,0,0";
	var colA = "left,center,left,center,left,center,left,left,left,left,left,left,left,left,left,left,left";
	var colT = "ro,ro,ro,ed,ro,ro,ro,ro,ro,ro,ro,ro,ro,ro,ro,ro,ro";
	var colSrt = "str,str,str,str";

	GrdGen = new dhtmlXGridObject('GrdGen');
	createGrid(GrdGen,GridBean["0*0"],colW,colA,colT,colSrt);

	GrdMim = new dhtmlXGridObject('GrdMim');
	createGrid(GrdMim,GridBean["1*1"],colW,colA,colT,colSrt);							
	
	exeQryFlag = 0 ;
	if(Flag ==0)
		executeQuery("GEN",BeanArray[0],"nill","jsplib/loadData.jsp","n","GEN");	
	if(Flag==1)
		executeQuery('MAN',BeanArray[1],'nill','jsplib/loadData.jsp','n','GEN');
	
		
	document.forms[0].Delete_Row.style.display = 'none';
	//document.forms[0].Insert_Before.style.display = 'none';
	create_hidden_fields(XmlFile);
	setFormTitle("Configuration Paramerters Setting");
}

function execute (res)
{
	var getRes=res.split("#");
//alert(getRes);

	if (res.toUpperCase().indexOf('EXCEPTION') != -1 )
	{
		showAlert("3006^","","",1);
		return (false);
	}
//	if(getRes[1].indexOf('GEN')!=-1 )													// for tab GEN
	if(Flag == 0 )													// for tab GEN
	{
		SetVal(FormObj,getRes[1],GrdGen);									// XmlFile	- created at server side for grid
		xmlFileArray[0]=getRes[1];
		Flag = 1;
	}
//	else if (getRes[1].indexOf('MIM')!=-1 )
	else if (Flag == 1 )
	{
		SetVal(FormObj,getRes[1],GrdMim);								// XmlFile	- created at server side for grid
		xmlFileArray[1]=getRes[1];
		Flag=2;
		exeQryFlag = 1;
	}

}

function createGrid(grdObj,grdLbl,colWidth,colAling,colType,ColSort)
{
	//for mtlr grid grid 
	grdObj.setImagePath("../../images/");
	grdObj.setHeader(grdLbl);
	grdObj.setInitWidths(colWidth);
	grdObj.setColAlign(colAling)
	grdObj.setColTypes(colType);
	grdObj.setColSorting(ColSort)

	//to add event handler to grid
	grdObj.setOnEditCellHandler(myDoOnCellEdit);
	grdObj.setOnRowSelectHandler(doOnRowSelected);
	grdObj.init();
	//grdObj.enableLightMouseNavigation(true);
	
}

///* cpoied from lib
var ret_keyval = 0;
var curobj = "";
var alt_bean = new Array();
var grid_bean = new Array();
var gridentflg = 0;
var gridcol_array;
var lov_grid_obj = "";
var cellval = "";
var grd_cl_flg = 0;
var execute_qry_flg = 0;
var grid_xmlfile = "";

function myDoOnCellEdit(stage,rowId,cellInd)					// process to executed on cell edited
{
	var nocol = this.getColumnCount();
	var grid_obj = this.getHeaderCol(nocol-1);

	if(stage == 1)
	{
		gridentflg = 1;
		glob_grid = grid_obj;
		glob_col = cellInd;
		glob_row = rowId;
		glob_tab = this.getHeaderCol(nocol-2);
		lov_grid_obj = this;
		oldValue = this.cells(rowId,cellInd).getValue();
//		alert(this.cells(rowId,cellInd).getValue()+"   : " + oldValue );
	}
	/*else
	{
		gridentflg = 0;
		glob_col = -1;
		glob_row = -1;
		glob_tab = "";
		glob_grid = "";
		lov_grid_obj = "";
	}
*/
	if(stage == 2)
	{	
		for(grval=0;grval<grid_bean.length;grval++)
		{
			if(grid_bean[grval] == grid_obj)
			{
				var grd_ary = grid_bean[""+grval+"*"+grval+"*"+grval].split(",");
				// stage = 0 : entered to cell
				// stage = 1 : Cell opened for editing
				// stage = 2 : leaving cell after change

				// to be removed
				if(grd_cl_flg == 0)
					cellval = this.cells(rowId,cellInd).getValue();
				
				/*************************************************************************************** own code*/
				var prop = 0;
				var propertyArray = "";
				var dataType = "";
				switch (this.cells(rowId,cellInd+2).getValue().toUpperCase())
				{
					case 'C' :
					case 'S' :
							dataType = "VARCHAR2";
							break;
					case 'I' :
							dataType = "INT";
							break;
					case 'F' :
							dataType =  "REAL";
							break;
					case 'D' :
					case 'M' :
					case 'T' :
							dataType = "DATE";
				}
				for( var i=0,propertyArray="" ;BeanArray["0*1*"+i];i++)
				{
					switch(i)
					{
						case 3 :
							propertyArray = propertyArray + i+"|" + dataType + ",";
							break;
						case 8:
							propertyArray = propertyArray + i+"|" + this.cells(rowId,cellInd+3).getValue()+ ",";
							break;
						case 9 :
							propertyArray = propertyArray + i+"|" + this.cells(rowId,cellInd+4).getValue()+ ",";
							break;
						default : 
							propertyArray = propertyArray + i+"|" + BeanArray["0*1*"+i] + ",";
					}
				}

				propertyArray = propertyArray.substring(0,propertyArray.length-1);
				/****************************************************************************************/
				//old statement var ch = validate_grid(this,rowId,cellInd,grd_ary[cellInd],cellval);
				//alert(oldValue);
				var ch = validateField(cellval,propertyArray );
				var c = this.cell;

				if(ch==false)
				{
					if (c.parentNode._locked)
						return false;
					this.editor = this.cells4(c);
					if(this.editor!=null)
					{
						if (this.editor.isDisabled()) 
						{
							this.editor=null;
							return false;
						};
						c.className+=" editable";
						if(this.callEvent("onEditCell",[0,this.row.idd,this.cell._cellIndex])!=false)
						{
							this._Opera_stop=(new Date).valueOf();
							this.editor.edit();
							this.callEvent("onEditCell",[1,this.row.idd,this.cell._cellIndex]);
							c.setValue(cellval);
						}
						else
						{
							this.editor=null;
						}
					}
				}
				else
				{
					this.cells(rowId,cellInd).setValue(cellval);
					grd_cl_flg = 0;
				}
				return cellval;
			}
		}
		this.editor=null;
		return cellval;
	}
}

function doOnRowSelected(id)
{	
	gridObj = this

   	var entryByVal=gridObj.cells(id,getColumnNo(gridObj,"sch_entryby")).getValue();
   	var entrydateVal=gridObj.cells(id,getColumnNo(gridObj,"sch_entrydate")).getValue();
   	var authbyVal=gridObj.cells(id,getColumnNo(gridObj,"sch_authby")).getValue();
   	var authdateVal=gridObj.cells(id,getColumnNo(gridObj,"sch_authdate")).getValue();

	document.getElementById("entryby").value=entryByVal;
	document.getElementById("entrydate").value=entrydateVal;
	document.getElementById("authby").value=authbyVal;
	document.getElementById("authdate").value=authdateVal;
	document.getElementById("dummyentrystatus").value="Authorize";
	//curGrd = this;
}

function save_fun()
{
	if(showAlert("1501^","","",2))
	{
		copyFromValueAtSave(GrdGen);
		generate_grid_data(GrdGen);
		copyFromValueAtSave(GrdMim);
		generate_grid_data(GrdMim);
		enableAll(FormObj);
		showAlert("1511^","","",1);
		deleteXml(xmlFileArray);
		location.replace("configuration_prm_gen_frm.jsp");
	}
}

function myKeyListener(e,key)
{
	return null;
}