var columnStr="";
var defrepqrymaptlrObj="";
var repqry_tbljoincondObj="";
var mainquery="select ";
var showfiterby="";
var showseqsort="";
var selqry="";
var colmfield="";
var counter=0;
var seqcounter=0;
var selecttablename="";
var fromjoinqry="";
var stm="";
var rowvalueStr='';
var msgjoin='';
var groupingsetsObj='';
var seqno=1;
var setaliasname = '';
var storeField = new Array();
var storeFilter = new Array();
var tbltype ='';
var qrytype='';
var grpcomb='';
var chkgridselect=0;
var svflag =0;
var tqid1 = [4];
var fildtyp = '';
var filton='';
var dfmseq = 1,fldseq=1;
var cdchk = 0;
var chgflg=0;
var comoper='';
var disvar = 0,dlkflg=0;
var toqcd='',toqnm='',toqam='',stopevent='',sresflg=0;
var fldid = [3];
var keys = new Array();
var dt,uentry;
var usertype = '';
var loginusertype = '';
var returnValueFlag = 0;

function callExpressionBuilder()
{
	/*var tablelist = document.getElementById('tablenamelist').value;
	
	
	var tabletype= document.getElementById('drqmhdr_tabletype').value;
	
	if(tabletype == 'ST')
	{
		tableNameList=document.getElementById('drqmhdr_tablecode').value;
	}
	if(tabletype == 'MTQ')
	{
		tableNameList=repqry_tbljoincondObj.collectValues(getColumnNo(repqry_tbljoincondObj,"tqid"));
	}
	
	tableNameList=","+tableNameList+",";*/
	
	//for passing the values to expression builder jsp page as per the table type
	var tableNameList='';
	var querynamelist='';
	
	if(document.getElementById('drqmhdr_tabletype').value == 'ST')
	{
		document.getElementById('querynamelist').value = '';
		document.getElementById('tablenamelist').value = ','+document.getElementById('drqmhdr_tablecode').value+',';
		tableNameList = ','+document.getElementById('drqmhdr_tablecode').value+',';
	}
	if(document.getElementById('drqmhdr_tabletype').value == 'SQ')
	{
		//document.getElementById('querynamelist').value = ','+document.getElementById('drqmhdr_tablecode').value+',';
		document.getElementById('tablenamelist').value = ','+document.getElementById('drqmhdr_tablecode').value+',';
		tableNameList = ','+document.getElementById('drqmhdr_tablecode').value+',';
		//querynamelist = ','+document.getElementById('drqmhdr_tablecode').value+',';
	}
	if(document.getElementById('drqmhdr_tabletype').value == 'MTQ')
	{
		var tblstrng="";
		var tbnm = '',tbtype='',qrystr='';		
		for(var i=0;i<repqry_tbljoincondObj.getRowsNum();i++)
		{
			
				tbnm   = get_field_value('repqry_tbljoincond','tqid',i);
				if(tbnm!="")
				{  
					tblstrng=tblstrng+""+tbnm+",";
				}
		}
			
		tableNameList = ","+tblstrng;
		//querynamelist = qrystr;	
	}
	
	var queryid = document.getElementById('drqmhdr_defid').value;
	window.open("expressionbuild.jsp?tablelist="+tableNameList+"&querylist="+querynamelist+"&queryid="+queryid);	
}

var map = ['' , ''];
var k=0;
function myfunction(e)
{
	
	
	//map[0] = e.keyCode;
	//alert(e.which);
	
	//map[k] = key;
	
	/*if(e.keyCode == 17 || e.keyCode == 100)
	{
		map[k] = e.keyCode;
		alert(map[k]);
		k = k+1;
		
	}
	
	if(!isBlank(map[1]))
	{
	//	alert(map[1]);
		if(map[0] == 17 && map[1] == 'D')
		{
			alert('you pressed  alt & d');	
		}
	}
	else
	map[1] = e.keyCode;*/
	
	
}


function deleteMyRow()
{
	//alert("1");

		//code for deleting the row
		var queryid = document.getElementById('drqmhdr_defid').value;
	//	var rowid=gridObject.getSelectedId();
		var dflg = 0;
		var st;
		
			

			if(chkgridselect == 1)
			{
				sresflg = 1;
				saveAndResume();
				var tbalias = get_field_value('repqry_tbljoincond','aliasname',Number(repqry_tbljoincondObj.getSelectedId())-1);
				var tbseq   = get_field_value('repqry_tbljoincond','tablesequence',Number(repqry_tbljoincondObj.getSelectedId())-1);
				
				if(!isBlank(tbalias))
				{
					var seq = Number(repqry_tbljoincondObj.getSelectedId());
					//checking the table is used in another row or in another grid or not.
					var qry = "select chktablealias('"+queryid+"','"+tbalias+"',"+tbseq+") from dual";
					newExecuteQuery('repqry_tbljoincond' , '', "jsplib/exeLoadData.jsp","n","MAN",'detail', qry);
					//alert(getResultData);
					if(getResultData != 'Y')
					{
						alert(getResultData);
					}
					else
					{
						repqry_tbljoincondObj.cells(repqry_tbljoincondObj.getSelectedId(),(repqry_tbljoincondObj.getColumnCount()-1)).setValue(0);
						deleteRow_fun();
						qry = "delete from repqry_tbljoincond where qryid = '"+queryid+"' and tablesequence = "+tbseq+" ";
						newExecuteQuery('repqry_tbljoincond' ,'' ,"jsplib/exeLoadData.jsp","n","MAN",'detail', qry);

						//document.getElementById('Save').focus();
						//saveAndResume();
					}
				}
				else if(isBlank(tbalias))
				{
					setPropertyValue('repqry_tbljoincond','tqid','required','n');
					repqry_tbljoincondObj.cells(repqry_tbljoincondObj.getSelectedId(),(repqry_tbljoincondObj.getColumnCount()-1)).setValue(0);
					deleteRow_fun();
					qry = "delete from repqry_tbljoincond where qryid = '"+queryid+"' and tablesequence = "+tbseq+" ";
					newExecuteQuery('repqry_tbljoincond' ,'' ,"jsplib/exeLoadData.jsp","n","MAN",'detail', qry);

				}
					
			}
			else if(chkgridselect == 2)
			{
				sresflg = 1;
				saveAndResume();
				setPropertyValue('defrepqrymaptlr' , 'drqm_cename','required','n');
				setPropertyValue('defrepqrymaptlr' , 'drqm_expression','required','n');
				setPropertyValue('defrepqrymaptlr' , 'drqm_fieldalias','required','n');
				//setPropertyValue('defrepqrymaptlr' , 'drqm_cealiascode','required','n');
				//alert("in");
				//var tbalias = get_field_value('defrepqrymaptlr','drqm_cealiascode',Number(defrepqrymaptlrObj.getSelectedId())-1);
				var tbalias = get_field_value('defrepqrymaptlr','drqm_fieldalias',Number(defrepqrymaptlrObj.getSelectedId())-1);
				var fldseq  = get_field_value('defrepqrymaptlr','drqm_fieldseq'   ,Number(defrepqrymaptlrObj.getSelectedId())-1);
				//alert(tbalias);
				if(!isBlank(tbalias))
				{
					//check field is used in another filter grid or grouping sets grid
					var qry = "select validate_field('"+queryid+"','"+tbalias+"','D') from dual";
					newExecuteQuery('defrepqrymaptlr' , '', "jsplib/exeLoadData.jsp","n","MAN",'detail', qry);
					//alert(getResultData.indexOf('Expression'));
					
					if(!isBlank(getResultData) && getResultData.indexOf('Expression') <= 0)
					{
						if(getResultData != 'Y')
						{
							//alert(getResultData);
							alert('You Can Not Delete This Row, Because This Row Is Used In Filter Grid Or Grouping Sets Grid or In Another Query');
						}
						else
						{
							defrepqrymaptlrObj.cells(defrepqrymaptlrObj.getSelectedId(),(defrepqrymaptlrObj.getColumnCount()-1)).setValue(0);
							deleteRow_fun();
							qry = "delete from defrepqrymaptlr where drqm_defid = '"+queryid+"' and drqm_fieldseq = "+fldseq+" ";
							newExecuteQuery('defrepqrymaptlr' ,'' ,"jsplib/exeLoadData.jsp","n","MAN",'detail', qry);
						}
					}
					else
					{
						if(isBlank(getResultData))
						{
							defrepqrymaptlrObj.cells(defrepqrymaptlrObj.getSelectedId(),(defrepqrymaptlrObj.getColumnCount()-1)).setValue(0);
							deleteRow_fun();
							qry = "delete from defrepqrymaptlr where drqm_defid = '"+queryid+"' and drqm_fieldseq = "+fldseq+" ";
							newExecuteQuery('defrepqrymaptlr' ,'' ,"jsplib/exeLoadData.jsp","n","MAN",'detail', qry);
						}
						else
						{
							alert(getResultData);
						}
						//deleteRow_fun();
						//deleteOneRow(defrepqrymaptlrObj);
					}
				}
				else
				{
					defrepqrymaptlrObj.cells(defrepqrymaptlrObj.getSelectedId(),(defrepqrymaptlrObj.getColumnCount()-1)).setValue(0);
					deleteRow_fun();
					qry = "delete from defrepqrymaptlr where drqm_defid = '"+queryid+"' and drqm_fieldseq = "+fldseq+" ";
					newExecuteQuery('defrepqrymaptlr' ,'' ,"jsplib/exeLoadData.jsp","n","MAN",'detail', qry);				
				}
			}
			else if(chkgridselect == 3)
			{
				
				var fltseq  = get_field_value('datafiltermap','dfm_seqno',Number(getGridObject('datafiltermap').getSelectedId())-1);
				sresflg = 1;
				saveAndResume();
				setPropertyValue('datafiltermap' , 'dfm_expression','required','n');
				//setPropertyValue('datafiltermap' , 'dfm_aliasname','required','n');
				setPropertyValue('datafiltermap' , 'dfm_aliascode','required','n');
				setPropertyValue('datafiltermap' , 'dfm_title','required','n');
				deleteRow_fun();
				qry = "delete from datafiltermap where dfm_defid = '"+queryid+"' and dfm_seqno = "+fltseq+" ";
				newExecuteQuery('datafiltermap' ,'' ,"jsplib/exeLoadData.jsp","n","MAN",'detail', qry);	
					//saveAndResume();
			}
			else if(chkgridselect == 4)
			{
				var gsseq  = get_field_value('groupingsets','gs_seqno',Number(getGridObject('groupingsets').getSelectedId())-1);
				deleteRow_fun();
				qry = "delete from groupingsets where gs_qryid = '"+queryid+"' and gs_seqno = "+fltseq+" ";
				newExecuteQuery('groupingsets' ,'' ,"jsplib/exeLoadData.jsp","n","MAN",'detail', qry);
			}
			
}







function extraOnProgramLoad()
{
	
	//var width = screen.width;
	var height = screen.height;
	//alert(window.innerHeight+" "+height+" "+window.clientHeight);
	//alert(window.innerHeight+" "+document.documentElement.clientHeight+" "+document.body.clientHeight+" "+height);
	
	//document.getElementById('defineqryr').style.width='986px';
	document.getElementById('defineqryr').style.height=  '83%';// height+'px';
	dt = document.getElementById('drqmhdr_enttdt').value;
	uentry = document.getElementById('drqmhdr_entby').value;
	
	//style="width:986; height:1300;"
	
	document.getElementById('Run_Report_Excel').onclick = function()
	{
		exportData(this);
	};
	
	
	counter=1;
	seqcounter=1;
	svflag = 0;
	dfmseq = 1;
	defrepqrymaptlrObj=getGridObject("defrepqrymaptlr");
	repqry_tbljoincondObj=getGridObject("repqry_tbljoincond");
	
	for(var i =0 ;i<4;i++)
	{
		 tqid1[i] = '';
	}
	for(var j =0 ;j<3;j++)
	{
		fldid[j]='';	
	}
	
	//alert(document.getElementById('drqmhdr_extracond').value+" "+isBlank(document.getElementById('drqmhdr_extracond').value));
	//trim(document.getElementById('drqmhdr_extracond').value);
	//alert(document.getElementById('drqmhdr_extracond').value+" "+isBlank(document.getElementById('drqmhdr_extracond').value));
	
	//setPropertyValue('datafiltermap','dfm_cmpoprtr','combo_value_prompts','=~=#LIKE~LIKE#NOT LIKE~NOT LIKE#!=~!=#<~<#<=~<=#>~>#>=~>=#BETWEEN~BETWEEN#NOT BETWEEN~NOT BETWEEN#IS NOT NULL~IS NOT NULL#IS NULL~IS NULL#IN~IN#NOT IN~NOT IN');
	//alert(getGridObject('datafiltermap'));
	
	
	//adding the combo values to data filter grid in operator column
	var divObject=getGridObject('datafiltermap').getCombo(getFieldNo('datafiltermap','dfm_cmpoprtr')); 
	divObject.clear();
	var comboValStr = 'a~a#=~=#LIKE~LIKE#NOT LIKE~NOT LIKE#!=~!=#<~< #<=~<=#>~>#>=~>=#BETWEEN~BETWEEN#NOT BETWEEN~NOT BETWEEN#IS NOT NULL~IS NOT NULL#IS NULL~IS NULL#IN~IN#NOT IN~NOT IN';
	
	setPopulateInCombo_Static('datafiltermap','dfm_cmpoprtr',comboValStr);
	
	document.getElementById("Delete_Row").onclick=function()
	{
		//alert("!");
			deleteMyRow();
	};
	
	//document.getElementById('sarshow').style.display = '';
	//alert(document.getElementById('sarshow').innerHTML);
	//var offhg = document.getElementById('defineqryr');
	//offhg.style.height = '1300px';
	
	
	//code to deleting the row by ctrl+x
	var d = document.getElementById('multidefineqryreport');

	d.onkeydown = function(e) {
	  
	  var evt = window.event || e;
	 
	  var unicode = evt.keyCode? evt.keyCode : evt.charCode;
	  dlkflg = 0;
		
		if(unicode == 17 || unicode == 88)
		keys[unicode] = 1;
		
		if(keys[17]  == 1 && keys[88] == 1)
		{
			
			deleteMyRow();	
		//	alert("1"+unicode+" "+keys[17]+" "+keys[88]);
			keys[17]=0;
			keys[88]=0;
			dlkflg = 1;
		}	
	};
	
	d.onkeyup = function(e){
	  
	  var evt = window.event || e;
	  var unicode = evt.keyCode? evt.keyCode : evt.charCode;
		
		
		if(unicode == 17 || unicode == 88)
		keys[unicode] = 0;
		
		
	};

	
	
	
	
}
/*function beforeMyDeleteRow()
{
	
}*/

function extraOnFieldFocus(currentObject)
{
		if(currentObject.id == 'drqmhdr_querytype')
		{
			qrytype = currentObject.value;
		}
		
		if(currentObject.id == 'drqmhdr_groupcombt')
		{
			grpcomb = currentObject.value;
		}
		
		if(currentObject.id == 'drqmhdr_tabletype')
		{
			tbltype = currentObject.value;
		//	alert(tbltype+" "+currentObject.id);
		}
		if(currentObject.id == 'drqmhdr_tablecode')
		{
			//alert(toqcd);
			if(isBlank(toqcd))
			{
				toqcd = currentObject.value;
				toqnm = document.getElementById('qrybddef_tablename').value;
				toqam = document.getElementById('drqmhdr_tablealias').value;
			}
		}
		//alert(tbltype+" "+currentObject.id);
}

function showReportTableDefinition()
{
	
	//alert("1");
	setPropertyValue('defrepqrymaphdr','drqmhdr_tablecode','required','N');
	//alert("2");
	document.getElementById('drqmhdr_tablecode').disabled = true;
	document.getElementById('repqry_tbljoincond').style.width = '950';
	document.getElementById('repqry_tbljoincond').style.height = '160';
	document.getElementById('repqry_tbljoincond').style.display = '';
	//alert("3");
	document.getElementById('add_new').disabled = false;
	document.getElementById('drqmhdr_tablecode').value = "";
	document.getElementById('qrybddef_tablename').value = "";
	document.getElementById('drqmhdr_tablealias').value = "";
	//alert("$");
	
}

function setToReportTableDefinition()
{

	var tcode =  document.getElementById('drqmhdr_tablecode').value;
	var tname =  document.getElementById('qrybddef_tablename').value;
	var talias = document.getElementById('drqmhdr_tablealias').value;
	//alert(tcode+" "+tname+" "+talias);
	showReportTableDefinition();
	//saveAndResume();
	
	//alert(tcode+" "+"-------------------");
	if(!isBlank(tcode))
	{
		//alert("in");
		addRowInGrid('repqry_tbljoincond');
		//tblnm,tqid,tblnmtodisplay,aliasname
		set_field_value('repqry_tbljoincond','tblnm',tcode,0);
		set_field_value('repqry_tbljoincond','tqid',tcode,0);
		set_field_value('repqry_tbljoincond','tblnmtodisplay',tname,0);
		set_field_value('repqry_tbljoincond','aliasname',talias,0);
		set_field_value("repqry_tbljoincond","tablesequence",seqcounter++,0);
		sresflg =1;
		saveAndResume();
	}
	
	
}

/*function increaseFormHeight(tblnm)
{
	
	
	var maindiv = document.getElementById('defineqryr');
	//alert(document.getElementById('defineqryr').style.height+" "+document.getElementById('defineqryr').offsetHeight);
	var iheight = parseInt(document.getElementById(tblnm).style.height);
	//alert(maindiv.offsetHeight+" "+iheight);
	//maindiv.style.overflow = 'auto';
	maindiv.style.height = (maindiv.offsetHeight + iheight) + 'px';
	
	//maindiv.style = "overflow: auto; height: "+(maindiv.offsetHeight + iheight)+"px;";
	
//	maindiv.setAttribute("style","height:1160px");
	//defineqryr
	
	//document.getElementById('defineqryr').style.height = '1300px';
	document.getElementById('fe_r').style.height =  '100%';
}


function decreaseFormHeight(tblnm)
{
	
	var maindiv = document.getElementById('defineqryr');
	//alert(document.getElementById('defineqryr').style.height+" "+document.getElementById('defineqryr').offsetHeight);
	var iheight = parseInt(document.getElementById(tblnm).style.height);
	//alert(maindiv.offsetHeight+" "+iheight);
	maindiv.style.height = (maindiv.offsetHeight - iheight) + 'px';
	document.getElementById('fe_r').style.height = '100%';
	
}*/

function chkSTableSQuery(tbltype , val , qid)
{
	
	var qry='';
	qry = "select chkgrpsets('"+qid+"','DEFREPQRYMAPHDR',0) from dual";
	newExecuteQuery('defrepqrymaphdr' , 'drqmhdr_tabletype', "jsplib/exeLoadData.jsp","n","MAN",'master', qry);
	if(Number(getResultData) > 0)
	{
		alert('You Have Selected The Values In Field  Definition Grid ,So Yo Can Not Change');
		return false;
	}
	
return true;	
}

function copyqrydata()
{
	var query_id = document.getElementById('drqmhdr_defid').value;	
	
	if(!isBlank(query_id))
	{
		var ret_val  = window.showModalDialog("../jspservlet/copyQueryWindowDisplay.jsp?qr_id="+query_id,null,"dialogHeight:400px;dialogWidth:900px;dialogLeft:100px;dialogTop:100px;scrollbars=yes"); 
	}
	else if(isBlank(query_id))
	{
		alert('Query Id Must Be Entered');	
	}
}

function disabledFormFields()
{
	document.getElementById('drqmhdr_defid').disabled = true;
	document.getElementById('drqmhdr_defname').disabled = true;
	document.getElementById('drqmhdr_aliasname').disabled = true;
	document.getElementById('drqmhdr_querytype').disabled = true;
	document.getElementById('drqmhdr_groupcombt').disabled = true;
	document.getElementById('drqmhdr_grandsum').disabled = true;
	document.getElementById('drqmhdr_tabletype').disabled = true;
	document.getElementById('a_new').disabled = true;
	document.getElementById('add_row').disabled = true;
	document.getElementById('Save').disabled = true;
	document.getElementById('SaveResume').disabled = true;
	document.getElementById('add_new').disabled = true;
}

function extraOnFieldBlur(currentObject)
{
	var qry='';
	var defnid = document.getElementById('drqmhdr_defid').value;
	//var document.getElementById('drqmhdr_defid').value;
	var aliasnm = document.getElementById('drqmhdr_aliasname').value;
	var temptp='';
	var temptp1 = '';//another variable to store for previous value of table type
	//alert(currentObject.value);
	if(currentObject.id == 'drqmhdr_defid' && svflag == 0)
	{
		var usertype_qry = "select nvl(usm_usrtype, 'S') from users_mst_gen where usm_code in ( ";
		usertype_qry     = usertype_qry + " select drqmhdr_entby from defrepqrymaphdr where drqmhdr_defid = '"+currentObject.value+"') ";
		newExecuteQuery('usertype_qry', 'usertype_qry', "jsplib/exeLoadData.jsp","n","MAN",'master', usertype_qry);
		usertype    	 = getResultData;
		
		
		entryby          = document.getElementById('entryby').value;
		var loginusertype_qry = "select usm_usrtype from users_mst_gen where usm_code = '"+entryby+"' ";
		newExecuteQuery('loginusertype_qry', 'loginusertype_qry', "jsplib/exeLoadData.jsp","n","MAN",'master', loginusertype_qry);
		loginusertype    = getResultData;
		
		if(usertype == 'S' && loginusertype != 'S')
			disabledFormFields();
	}
	if(currentObject.id == 'drqmhdr_tabletype' && svflag == 0)
	{	
		if(isBlank(defnid) || isBlank(aliasnm))
		{
			alert('Query Id And Alias Name Must Required');	
			currentObject.value = tbltype;
		}
		else
		{
		
			//alert(tbltype);
				if(tbltype == 'ST')
				{
					//code for when changing the table type from single table to single query or multiple table / query
					if(currentObject.value == 'SQ')
					{
						temptp1 = tbltype;
						temptp = currentObject.value;
						currentObject.value = tbltype;
						sresflg = 1;
						saveAndResume();
						currentObject.value = temptp;
						if(!chkSTableSQuery(tbltype , currentObject.value , defnid))
						{
							currentObject.value = temptp1;
							tbltype = '';
							document.getElementById('drqmhdr_tablecode').focus();
						}
						else
						{
							setPropertyValue('defrepqrymaphdr','drqmhdr_tablecode','lovqry','qrydefid');	
							document.getElementById('drqmhdr_tablecode').value = "";
							document.getElementById('qrybddef_tablename').value = "";
							document.getElementById('drqmhdr_tablealias').value = "";
							//document.getElementById('drqmhdr_tablecode').focus();
							setPropertyValue('defrepqrymaphdr','drqmhdr_tablecode','required','n');
							document.getElementById('drqmhdr_tablecode').focus();
							cdchk = 1;
						}
					}
					else if(currentObject.value == 'MTQ')
					{
						//increaseFormHeight('repqry_tbljoincond');

						setToReportTableDefinition();
						document.getElementById('add_new').focus();
						tbltype = '';
						//return true;
					}
				}
				else if(tbltype == 'SQ')
				{
					
						if(currentObject.value == 'ST')
						{
							//code for when changing the single query to single table or multiple table / query
							temptp1 = tbltype;
							temptp = currentObject.value;
							currentObject.value = tbltype;
							sresflg = 1;
							saveAndResume();
							currentObject.value = temptp;
							if(!chkSTableSQuery(tbltype , currentObject.value , defnid))
							{
								currentObject.value = temptp1;
								tbltype = '';
								document.getElementById('drqmhdr_tablecode').focus();
							}
							else
							{
								//setPropertyValue('defrepqrymaphdr','drqmhdr_tablecode','required','Y');
								setPropertyValue('defrepqrymaphdr','drqmhdr_tablecode','lovqry','qrytablecode');
								document.getElementById('drqmhdr_tablecode').value = "";
								document.getElementById('qrybddef_tablename').value = "";
								document.getElementById('drqmhdr_tablealias').value = "";
								//document.getElementById('drqmhdr_tablecode').focus();
								//validFlag = 1;
								//validFieldFlag = 1;
								setPropertyValue('defrepqrymaphdr','drqmhdr_tablecode','required','n');
							    document.getElementById('drqmhdr_tablecode').focus();
								cdchk = 1;
							}
							
						}
						else if(currentObject.value == 'MTQ')
						{
							
							setToReportTableDefinition();
							document.getElementById('add_new').focus();
						}
					
				}
				else if(tbltype == 'MTQ')
				{
					//alert("in mtq");
						if(currentObject.value == 'MTQ')
						{
							
						}
						else
						{
							//code for when changing the table type from multiple table to single table or single query
							temptp1 = tbltype;
							temptp = currentObject.value;
							currentObject.value = tbltype;
							sresflg =1;
							saveAndResume();
							currentObject.value = temptp;
							
							qry = "select chkgrpsets('"+defnid+"','REPQRY_TBLJOINCOND' ,0) from dual";
							newExecuteQuery('defrepqrymaphdr' , 'drqmhdr_groupcombt', "jsplib/exeLoadData.jsp","n","MAN",'master', qry);
							if(Number(getResultData) > 0)
							{
								alert('You Defined Rows In Table Definition Grid,So You Can Not Change');
								currentObject.value = temptp1;
								tbltype = '';
								document.getElementById('add_new').focus();
							}
							else
							{
		
								document.getElementById('drqmhdr_tablecode').disabled = false;
//								document.getElementById('repqry_tbljoincond').style.width = '0';
//								document.getElementById('repqry_tbljoincond').style.height = '0';
								document.getElementById('repqry_tbljoincond').style.display = 'none';
								document.getElementById('add_new').disabled = true;
								
								if(currentObject.value == 'ST')
								{
									
									setPropertyValue('defrepqrymaphdr','drqmhdr_tablecode','lovqry','qrytablecode');
									//setPropertyValue('defrepqrymaphdr','drqmhdr_tablecode','required','Y');
									document.getElementById('drqmhdr_tablecode').value = "";
									document.getElementById('qrybddef_tablename').value = "";
									document.getElementById('drqmhdr_tablealias').value = "";
									document.getElementById('drqmhdr_tablecode').focus();
									//decreaseFormHeight('repqry_tbljoincond');
								}
								if(currentObject.value == 'SQ')
								{
									setPropertyValue('defrepqrymaphdr','drqmhdr_tablecode','lovqry','qrydefid');
									//setPropertyValue('defrepqrymaphdr','drqmhdr_tablecode','required','Y');
									document.getElementById('drqmhdr_tablecode').value = "";
									document.getElementById('qrybddef_tablename').value = "";
									document.getElementById('drqmhdr_tablealias').value = "";
									document.getElementById('drqmhdr_tablecode').focus();
								}
							}
						}
						
				}
		}
			
	
	}
	if(currentObject.id == 'drqmhdr_tablecode' && svflag == 0)
	{
		 var tbtype = document.getElementById('drqmhdr_tabletype').value;
		 if(tbtype == 'ST' || tbtype == 'SQ')
		 {
			 //alert(cdchk);
			if(isBlank(currentObject.value))
			{
				if(isBlank(currentObject.value) && cdchk == 0)
				{
					alert('Code Must Be Entered');
					document.getElementById('drqmhdr_tablecode').focus();
					//validFlag = 1;
					//validFieldFlag = 1;
					return false;
				}
				else if(cdchk == 1)
				{
					cdchk = 0;
					document.getElementById('drqmhdr_tablecode').focus();
				}
			}
			else if(!isBlank(currentObject.value))
			{
				//code for checking the table code or query code
				if(toqcd != currentObject.value)
				{
					sresflg = 1;
					saveAndResume();
					var qry = "select chktablealias('"+defnid+"','"+toqam+"',0) from dual";
					newExecuteQuery('qry' , '', "jsplib/exeLoadData.jsp","n","MAN",'detail', qry);
					//alert(getResultData);
					if(getResultData != 'Y')
					{
						alert('Table Alias Name Of Current Selected Row Is Used In The  Field Definition Grid ,So You Can Not Change');
						currentObject.value = toqcd;
						document.getElementById('qrybddef_tablename').value = toqnm;
						document.getElementById('drqmhdr_tablealias').value = toqam;
					}
					else
					{
						toqcd = currentObject.value;
						toqnm = document.getElementById('qrybddef_tablename').value;
						toqam = document.getElementById('drqmhdr_tablealias').value;
					}
				}
			}
		 }
		 
	}
	
	
	
	if(currentObject.id == 'drqmhdr_aliasname' && svflag == 0)
	{
		var aliasname = document.getElementById('drqmhdr_aliasname').value;
		var status	  =	document.getElementById('drqmhdr_savestatus').value;
		var queryid = document.getElementById('drqmhdr_defid').value;
		
		//alert(status);
		if(!isBlank(aliasname))
		{
			if(codefield(aliasname))
			{
				alert('Only A-Z,0-9,_ Characters Allowed');	
				document.getElementById('drqmhdr_aliasname').value = "";
				validFlag = 1;
				validFieldFlag = 1;
				return false;
			}
		}
		
		
		if(status == 'U')
		{
			//alert(aliasname);
			//checking the alias name when save  status is unsaved
			var queryid = document.getElementById('drqmhdr_defid').value;
			var chk = "select count(*) from defrepqrymaphdr where drqmhdr_aliasname = '"+aliasname+"' and  drqmhdr_defid != '"+queryid+"'";
			//setZeroValueFlag = "y";
			newExecuteQuery('defrepqrymaphdr' , 'drqmhdr_aliasname', "jsplib/exeLoadData.jsp","n","MAN",'master', chk);
//			exeQryFlag = 0;
			var chkalias = getResultData;
			//alert(chkalias);
			if(chkalias == 1)
			{
				alert('Alias Name Already Exist');
				document.getElementById('drqmhdr_aliasname').value = "";
				document.getElementById('drqmhdr_aliasname').focus();
				validFlag = 1;
				validFieldFlag = 1;
				return false;
			}
			else
			{
				chk = "select count(*) from qurybuilddefhdr where qrybddef_aliastablename = '"+aliasname+"' ";
				newExecuteQuery('qurybuilddefhdr' , 'drqmhdr_aliasname', "jsplib/exeLoadData.jsp","n","MAN",'master', chk);
				chkalias = getResultData;
				if(chkalias == 1)
				{
					alert('Alias Name Must Be Unique');
					document.getElementById('drqmhdr_aliasname').value = "";
					document.getElementById('drqmhdr_aliasname').focus();
					validFlag = 1;
					validFieldFlag = 1;
					return false;
					//document.getElementById('drqmhdr_defid').value="";
					//document.getElementById('drqmhdr_defid').focus();
				}
				
				
			}
		}
		else if(status == 'S' || status == 'SR')
		{
			if(setaliasname != document.getElementById('drqmhdr_aliasname').value)
			{
				alert('If Save Status Is Save Or Save And Resumed ,Then You Can Not Change The Alias Name');
				//alert(aliasname);
				document.getElementById('drqmhdr_aliasname').value = setaliasname;
			}
		}
		
		
	}
	if(currentObject.id == 'drqmhdr_defid' && svflag == 0)
	{
		var queryid = document.getElementById('drqmhdr_defid').value;
		var queryval = currentObject.value;
		var chrcd = 0,flg=0;
		
		if(!isBlank(queryval))
		{
			if(codefield(queryval))
			{
				alert('Only A-Z,0-9,_ Characters Allowed');	
				document.getElementById('drqmhdr_defid').value = "";
				validFlag = 1;
				validFieldFlag = 1;
				return false;
			}
		}
				
		var chk = "select count(*) from qurybuilddefhdr where qrybddef_tablecode = '"+queryid+"' and qrybddef_tabletype != 'Q'";
		newExecuteQuery('qurybuilddefhdr' , '', "jsplib/exeLoadData.jsp","n","MAN",'master', chk);
		var chkalias = getResultData;
		if(chkalias == 1)
		{
			alert('Query Id Must Be Unique');	
			document.getElementById('drqmhdr_defid').value="";
			//document.getElementById('drqmhdr_defid').focus();
			validFlag = 1;
			validFieldFlag = 1;
			return false;
		}
	}
	if(currentObject.id == 'drqmhdr_querytype' && svflag == 0)
	{
			//var defnid = document.getElementById('drqmhdr_defid').value;
			var qtypst = '';
			var qtypst1 = '';//another varible to store for which is previous value of query type
			if(isBlank(defnid) || isBlank(aliasnm))
			{
				alert('Query Id And Alias Name Must Required');	
				currentObject.value = qrytype;
			}
			else
			{
					//code for changing the query type only summary or details with group summary to only details
					if(currentObject.value == 'OD')
					{
						//alert(qrytype);
						if(qrytype == 'OS' || qrytype == 'DS')
						{
							qtypst1 = qrytype;
							qtypst = currentObject.value ;
							currentObject.value = qrytype;
							sresflg = 1;
							saveAndResume();
							currentObject.value=qtypst;
							if(document.getElementById('drqmhdr_groupcombt').value = 'GS')
							{	
									
								qry = "select chkgrpsets('"+defnid+"','GROUPINGSETS' , 0) from dual";
								newExecuteQuery('drqmhdr_querytype' , '', "jsplib/exeLoadData.jsp","n","MAN",'master', qry);
								if(Number(getResultData) > 0)
								{
										alert('Data Is Defined In Grouping Sets Grid,So You Can Not Change');	
										//alert('after validat');
										currentObject.value = qtypst1;
										//alert('set'+qrytype);
								}
								else
								{
										qry = "select chkgrpsets('"+defnid+"','DEFREPQRYMAPTLR' , 1) from dual";
										newExecuteQuery('drqmhdr_querytype' , '', "jsplib/exeLoadData.jsp","n","MAN",'master', qry);
										//alert(Number(getResultData));
										if(Number(getResultData)>0)
										{
											alert('You Defined Yes For Is A Group Field Column In Field Definition Grid , So You Can Not Change');	
											currentObject.value = qtypst1;
										}
										else
										{
											//alert('In Else');
												alert('You Are No Longer To Define Is A Group Field Column');
												document.getElementById('drqmhdr_groupcombt').value = 'N';
												document.getElementById('drqmhdr_groupcombt').disabled = true;
												setPropertyValue('defrepqrymaptlr','drqmalsogrpfld','display_width','0');	
												document.getElementById('addrow_gs').disabled = true;
												document.getElementById('groupingsets').style.width = '0';
												document.getElementById('groupingsets').style.height = '0';
												document.getElementById('groupingsets').style.display='none';	
												sresflg = 1;
												saveAndResume();
										}
								}
							}
							else if(document.getElementById('drqmhdr_groupcombt').value != 'GS')
							{
								qry = "select chkgrpsets('"+defnid+"','DEFREPQRYMAPTLR' , 1) from dual";
								newExecuteQuery('drqmhdr_querytype' , '', "jsplib/exeLoadData.jsp","n","MAN",'master', qry);
								//alert(Number(getResultData));
								if(Number(getResultData)>0)
								{
									alert('You Defined Yes For Is A Group Field Column In Field Definition Grid , So You Can Not Change');	
									currentObject.value = qrytype;
								}
								else
								{
									//alert('In Else');
									alert('You Are No Longer To Define Is A Group Field Column');
									document.getElementById('drqmhdr_groupcombt').value = 'N';
									document.getElementById('drqmhdr_groupcombt').disabled = true;
									setPropertyValue('defrepqrymaptlr','drqmalsogrpfld','display_width','0');	
									sresflg = 1;
									saveAndResume();
								}
								
								
							}
							
						}
						
						//document.getElementById('drqmhdr_summpost').disabled = true;
						//document.getElementById('drqmhdr_groupcombt').disabled = true;
						//setPropertyValue('defrepqrymaptlr','drqm_alsogrpfld','display_width','0');
					}
					else 
					{
						//alert(currentObject.value);
						//code for changing the query type from details with group summary to only summary
						if(currentObject.value == 'OS')
						{
							
							if(qrytype == 'DS')
							{
								qtypst = currentObject.value ;
								currentObject.value = qrytype;
								sresflg = 1;
								saveAndResume();
								currentObject.value=qtypst;
								qry = "select chkgrpsets('"+defnid+"','DEFREPQRYMAPTLR',0) from dual";	 
								newExecuteQuery('drqmhdr_querytype' , '', "jsplib/exeLoadData.jsp","n","MAN",'master', qry);
								//alert(getResultData+" "+qrytype);
								if(Number(getResultData) > 0)
								{	
									//alert(getResultData+" "+qrytype);
									sresflg = 1;
									saveAndResume();
									document.getElementById('drqmhdr_groupcombt').focus();
								}
								else
								{
									alert('There Is No Row In Field Definition Grid,Which Contains Is A Group Field Also Yes And Summary Functions,So You Can Not Change');
									currentObject.value = qrytype;
									//alert('ok'+qrytype);
								}
							}
							else if(qrytype == 'OD')
							{
								document.getElementById('drqmhdr_groupcombt').disabled = false;
								document.getElementById('drqmhdr_groupcombt').focus();
							}
							
						}
						if(currentObject.value == 'DS')
						{
							if(qrytype == 'OD')
							{
								document.getElementById('drqmhdr_groupcombt').disabled = false;
								document.getElementById('drqmhdr_groupcombt').focus();
							}
							
						}
						
						//document.getElementById('drqmhdr_summpost').disabled = false;
						document.getElementById('drqmhdr_groupcombt').disabled = false;
						setPropertyValue('defrepqrymaptlr','drqmalsogrpfld','display_width','80');
						
					}
			}
	}
	if(currentObject.id == 'drqmhdr_groupcombt' && svflag == 0)
	{
		//var defnid = document.getElementById('drqmhdr_defid').value;
		//alert(currentObject.value);
		
		
		
		if(isBlank(defnid) || isBlank(aliasnm))
		{
			alert('Query Id And Alias Name Must Required');	
			currentObject.value = grpcomb;
		}
		else
		{
			//alert(currentObject.value+" "+grpcomb);
			if(currentObject.value == 'N')
			{
				alert('If Query Type Is Only Summary Or Details With Group Summary ,Then You Must Select Some Grouping Sets');
				currentObject.value = grpcomb;
				currentObject.focus();
				//return false;
			}
			else
			{
				//code for when grouping combination is not grouping sets
				if(currentObject.value != 'GS')
				{
					var sttemp = currentObject.value;
					//alert(grpcomb);
					//
					
					//code for if already selected grouping combination is grouping sets
					if(grpcomb == 'GS')
					{	
						currentObject.value = 'GS';
						sresflg = 1;
						saveAndResume();
						currentObject.value = sttemp;
						
						qry = "select chkgrpsets('"+defnid+"','GROUPINGSETS' , 0) from dual";
						newExecuteQuery('defrepqrymaphdr' , 'drqmhdr_groupcombt', "jsplib/exeLoadData.jsp","n","MAN",'master', qry);
						//alert(getResultData);
						if(Number(getResultData) > 0)
						{
								alert('Data Is Defined In Grouping Sets Grid,So You Can Not Change');	
								currentObject.value = 'GS';
								grpcomb = 'GS';
						}
						else
						{
								document.getElementById('addrow_gs').disabled = true;
								//document.getElementById('groupingsets').style.width = '0';
								//document.getElementById('groupingsets').style.height = '0';
								document.getElementById('groupingsets').style.display='none';
								currentObject.value = sttemp;
								sresflg = 1;
								saveAndResume();
						}
					}
				}
				else
				{
					if(currentObject.value == 'GS' && grpcomb == 'GS')
					{
						
						
					}
					else
					{
					//	alert(grpcomb);
						//if(grpcomb != 'GS')
						getGridObject('groupingsets').clearAll();
						
						document.getElementById('addrow_gs').disabled = false;
					//	document.getElementById('groupingsets').style.width = '950';
						//document.getElementById('groupingsets').style.height = '160';
						document.getElementById('groupingsets').style.display='';
					}
				}
			}
		}
	 }
	 if(currentObject.id == 'drqmhdr_defname')
	 {
		 document.getElementById('drqmhdr_defname').title = document.getElementById('drqmhdr_defname').value;
	 }
	 
	
	/*if(currentObject.id == 'drqmhdr_querytype')
	{
		var chksta = document.getElementById('drqmhdr_grandsum').checked;
		if((currentObject.value == 'OD' || currentObject.value == 'DS') && chksta)
		{
			alert('If You Select Only Details Or Details With Summary , Then Not Require To Check Grand Summary Required Checkbox');
			document.getElementById('drqmhdr_grandsum').checked = false;
		}
	}*/
	
	
}
function extraDoOnCheck(rowId, cellInd, state)
{
	
	if(state)
	{
		//setPropertyValue('studentdatacheck','drqm_dispseq','required','Y');
//		alert(rowId+"=="+gridObj.getRowIndex(rowId));
//		grdObject.selectRow(grdObject.getRowIndex(rowId),true);
		
		//chekcing the alias name is duplicate or not
		  var fldal = get_field_value('defrepqrymaptlr','drqm_fieldalias',Number(rowId)-1);
		  for(var i=0;i<defrepqrymaptlrObj.getRowsNum();i++)
		  {
			
			   if((get_field_value('defrepqrymaptlr','drqm_fieldalias',i) ==  fldal) && (i != Number(rowId)-1))
			   {
					alert('Field Alias Of This Row Is Matched At Row No,'+(i+1)+'Change The Field Alias Of This Row');		   
			   }
			 
		  }




		  set_field_value("defrepqrymaptlr","drqm_dispseq",counter++,Number(rowId)-1);
		  chgflg = 1;
		  //set_field_value("defrepqrymaptlr","drqm_alsogrpfld","Y",Number(rowId)-1);
	}
	else
	{   
		//chgflg = 1;
		
		//code for unchecking the checkbox
		disvar = get_field_value("defrepqrymaptlr","drqm_dispseq",Number(rowId)-1);
		set_field_value("defrepqrymaptlr","drqm_select",true,Number(rowId)-1);
		sresflg = 1;
		saveAndResume();
		set_field_value("defrepqrymaptlr","drqm_select",false,Number(rowId)-1);
		set_field_value("defrepqrymaptlr","drqm_dispseq","",Number(rowId)-1);
		//set_field_value("defrepqrymaptlr","drqm_alsogrpfld","N",Number(rowId)-1);
		//var qry = "select from dual";
		var queryid = document.getElementById('drqmhdr_defid').value;
		//var tbalias = get_field_value('defrepqrymaptlr','drqm_cealiascode',Number(rowId)-1);
		var tbalias = get_field_value('defrepqrymaptlr','drqm_fieldalias',Number(rowId)-1);
		var qry = "select validate_field('"+queryid+"','"+tbalias+"','S') from dual";
		newExecuteQuery('defrepqrymaptlr' , '', "jsplib/exeLoadData.jsp","n","MAN",'detail', qry);
		//alert(getResultData);
		if(getResultData != 'Y' && !isBlank(getResultData))
		{
			alert(getResultData);
			set_field_value("defrepqrymaptlr","drqm_dispseq",disvar,Number(rowId)-1);
			set_field_value("defrepqrymaptlr","drqm_select",true,Number(rowId)-1);
		}
		else
		{
			
			
			var msg='';
			//alert(get_field_value('defrepqrymaptlr','drqm_sortby',(rowid -1)));
			if(get_field_value('defrepqrymaptlr','drqm_sortby',Number(rowId)-1) != '')
			{
				//set_field_value('defrepqrymaptlr','drqm_sortby','',Number(rowId)-1)
				msg = msg + ',Sort Style';
			}
			if(get_field_value('defrepqrymaptlr','drqm_sortorder',Number(rowId)-1) != '')
			{
				//set_field_value('defrepqrymaptlr','drqm_sortby','',Number(rowId)-1)
				msg = msg + ',Sort Order';
			}
			if(get_field_value('defrepqrymaptlr','drqm_width',Number(rowId)-1) != '')
			{
				//set_field_value('defrepqrymaptlr','drqm_sortby','',Number(rowId)-1)
				msg = msg + ',Width';
			}
			if(get_field_value('defrepqrymaptlr','drqm_align',Number(rowId)-1) != '')
			{
				//set_field_value('defrepqrymaptlr','drqm_sortby','',Number(rowId)-1)
				msg = msg + ',Align';
			}
			if(get_field_value('defrepqrymaptlr','drqm_summary1',Number(rowId)-1) != 'N' && get_field_value('defrepqrymaptlr','drqm_summary1',Number(rowId)-1) != '')
			{
				//set_field_value('defrepqrymaptlr','drqm_sortby','',Number(rowId)-1)
				msg = msg + ',Summary1';
			}
			if(get_field_value('defrepqrymaptlr','drqm_summary2',Number(rowId)-1) != 'N' && get_field_value('defrepqrymaptlr','drqm_summary2',Number(rowId)-1) != '')
			{
				//set_field_value('defrepqrymaptlr','drqm_sortby','',Number(rowId)-1)
				msg = msg + ',Summary2';
			}
			if(get_field_value('defrepqrymaptlr','drqm_summary3',Number(rowId)-1) != 'N' && get_field_value('defrepqrymaptlr','drqm_summary3',Number(rowId)-1) != '')
			{
				//set_field_value('defrepqrymaptlr','drqm_sortby','',Number(rowId)-1)
				msg = msg + ',Summary3';
			}
			
			if(msg != '')
			{
					msg = msg.substring(1,Number(msg.length));
					if(confirm('If You Uncheck The Checkbox Then Value For '+msg+' Column For This Row Will Set To Blank'))
					{
						set_field_value('defrepqrymaptlr','drqm_sortby','',Number(rowId)-1);
						set_field_value('defrepqrymaptlr','drqm_sortorder','',Number(rowId)-1);
						set_field_value('defrepqrymaptlr','drqm_width','',Number(rowId)-1);
						set_field_value('defrepqrymaptlr','drqm_align','',Number(rowId)-1);
						set_field_value('defrepqrymaptlr','drqm_summary1','',Number(rowId)-1);
						set_field_value('defrepqrymaptlr','drqm_summary2','',Number(rowId)-1);
						set_field_value('defrepqrymaptlr','drqm_summary3','',Number(rowId)-1);
					//	saveAndResume();
						
					}
					else
					{
						  set_field_value("defrepqrymaptlr","drqm_dispseq",disvar,Number(rowId)-1);
						  set_field_value("defrepqrymaptlr","drqm_select",true,Number(rowId)-1);
						//  saveAndResume();
					}
					
			}
			else
			{
				 // saveAndResume();
			}
		}
	}
	
}

function afterExecuteQuery(tableName)
{   
//	alert('in'+exeQryFlag);
 	if(exeQryFlag==1)
	{
		
		if(document.getElementById('drqmhdr_tabletype').value == 'MTQ')
		{
			document.getElementById('drqmhdr_tablecode').disabled = true;
			//document.getElementById('repqry_tbljoincond').style.width = '950';
			//document.getElementById('repqry_tbljoincond').style.height = '160';
			document.getElementById('repqry_tbljoincond').style.display = '';
			document.getElementById('add_new').disabled = false;
			document.getElementById('drqmhdr_tablecode').value = "";
			document.getElementById('qrybddef_tablename').value = "";
			document.getElementById('drqmhdr_tablealias').value = "";
			setPropertyValue('defrepqrymaphdr','drqmhdr_tablecode','required','N');
			//alert(get_field_value('repqry_tbljoincond','tblcolumn1' , 1));
			var trowsjoin = repqry_tbljoincondObj.getRowsNum();
			//alert(trows);
			if(trowsjoin != 0)
			{
				seqcounter = get_field_value('repqry_tbljoincond','tablesequence' , trowsjoin - 1);
				seqcounter++;
			}

		}
		if(document.getElementById('drqmhdr_tabletype').value == 'ST' || document.getElementById('drqmhdr_tabletype').value == 'SQ' )
		{
			/*var trowsfield = defrepqrymaptlrObj.getRowsNum();
			if(trowsfield != 0)
			{
				counter = get_field_value('defrepqrymaptlr','drqm_dispseq' , trowsfield - 1);	
				counter++;
			}*/	
		}
		if(document.getElementById('drqmhdr_querytype').value != 'OD')
		{
			setPropertyValue('defrepqrymaptlr','drqmalsogrpfld','display_width','80');
			document.getElementById('drqmhdr_groupcombt').disabled = false;
			if(document.getElementById('drqmhdr_groupcombt').value == 'GS')
			{
				document.getElementById('drqmhdr_groupcombt').disabled = false;
				document.getElementById('addrow_gs').disabled = false;
				document.getElementById('groupingsets').style.width = '950';
				document.getElementById('groupingsets').style.height = '160';
				document.getElementById('groupingsets').style.display='';
			}
		}
		
		
		var qid = document.getElementById('drqmhdr_defid').value;
		var maxqry = "select max(drqm_dispseq) , max(drqm_fieldseq)  from  defrepqrymaptlr  where  drqm_defid = '"+qid+"' ";
		newExecuteQuery('defrepqrymaptlr' , '', "jsplib/exeLoadData.jsp","n","MAN",'detail', maxqry);
			// newExecuteQuery("datafiltermap",'',"jsplib/exeLoadData.jsp","n","MAN",'detail',getdatatype);
		var data = getResultData.split("~");
		counter = data[0];
		counter++;
		
		fldseq = data[1];
		fldseq++;
		
		maxqry = "select max(dfm_seqno) from  datafiltermap  where  dfm_defid= '"+qid+"' ";
		newExecuteQuery('defrepqrymaptlr' , '', "jsplib/exeLoadData.jsp","n","MAN",'detail', maxqry);
			// newExecuteQuery("datafiltermap",'',"jsplib/exeLoadData.jsp","n","MAN",'detail',getdatatype);
		dfmseq = getResultData;
		dfmseq++;
	
		//maxqry = "select max(dfm_seqno) from  datafiltermap  where  dfm_defid= '"+qid+"' ";
		 document.getElementById('drqmhdr_defname').title = document.getElementById('drqmhdr_defname').value;
		
		if(tableName == 'defrepqrymaptlr')
		{
			var qstr='';
			for(var i=0;i<defrepqrymaptlrObj.getRowsNum();i++)
			{
				//if('DC' == get_field_value('defrepqrymaptlr','drqm_fieldtype',i))
				//{
					//qstr = "select get_tablecolumntitle('"+get_field_value('defrepqrymaptlr','drqm_cealiascode',i)+"') from dual";
					//var drqm_defid_val=get_field_value('defrepqrymaptlr','drqm_defid',i);
					var rowid=defrepqrymaptlrObj.getRowId(i);
					var drqm_defid_val=defrepqrymaptlrObj.cells(rowid,getColumnNo(defrepqrymaptlrObj,"drqm_defid")).getValue();
					//console.log("drqm_defid_val :"+drqm_defid_val);
					qstr = "select drqm_alsogrpfld from defrepqrymaptlr where drqm_defid = '"+drqm_defid_val+"'  "+
					"and drqm_fieldalias ='"+get_field_value('defrepqrymaptlr','drqm_fieldalias',i)+"' ";
					//"and drqm_cealiascode ='"+get_field_value('defrepqrymaptlr','drqm_cealiascode',i)+"' ";
					//newExecuteQuery('defrepqrymaptlr' , 'drqm_cealiascode', "jsplib/exeLoadData.jsp","n","MAN",'master',qstr);
					newExecuteQuery('defrepqrymaptlr' , '', "jsplib/exeLoadData.jsp","n","MAN",'detail',qstr);
					//alert(getResultData);
					defrepqrymaptlrObj.cells(rowid,getColumnNo(defrepqrymaptlrObj,"drqmalsogrpfld")).setValue(getResultData);
					//set_field_value('defrepqrymaptlr','drqmalsogrpfld',getResultData,i);
				//}
				
			}
		}
		
		
		
		//alert(document.getElementById('drqmhdr_entdt').value+" "+document.getElementById('drqmhdr_entby').value);
		setaliasname = document.getElementById('drqmhdr_aliasname').value;
		
		var st = document.getElementById('drqmhdr_savestatus').value;
		var qt = document.getElementById('drqmhdr_querystatus').value;
		
		if(st == 'S')
		{
			document.getElementById('drqmhdr_savestatusd').value = 'Saved';
		}
		if(st == 'SR')
		{
			document.getElementById('drqmhdr_savestatusd').value = 'Save And Resumed';	
		}
		if(qt == 'I')
		{
			document.getElementById('drqmhdr_querystatusd').value = 'Invalid';
		}
		if(qt == 'V')
		{
			document.getElementById('drqmhdr_querystatusd').value = 'Valid';
		}
		

	}
	else
	{
		repqry_tbljoincondObj.clearAll();
		defrepqrymaptlrObj.clearAll();
		document.getElementById('drqmhdr_savestatus').value = 'U';
		document.getElementById('drqmhdr_querystatus').value = 'I';
		
		document.getElementById('drqmhdr_savestatusd').value = 'Unsaved';
		document.getElementById('drqmhdr_querystatusd').value = 'Invalid';

		
	}
}


function deleteColumnValues(colnm , rowno)
{
		if(colnm == 'tblcolumn_joincolumn1')
		set_field_value('repqry_tbljoincond','tblcolumn1','',rowno-1);
		if(colnm == 'tblcolumn_joincolumn2')
		set_field_value('repqry_tbljoincond','tblcolumn2','',rowno-1);
		if(colnm == 'tblcolumn_joincolumn3')
		set_field_value('repqry_tbljoincond','tblcolumn3','',rowno-1);
		if(colnm == 'tblcolumn_joincolumn4')
		set_field_value('repqry_tbljoincond','tblcolumn4','',rowno-1);
		if(colnm == 'tblcolumn_joincolumn5')
		set_field_value('repqry_tbljoincond','tblcolumn5','',rowno-1);
		if(colnm == 'tblcolumn_abvtblnm1')
		set_field_value('repqry_tbljoincond','joincolumn1','',rowno-1);
		if(colnm == 'tblcolumn_abvtblnm2')
		set_field_value('repqry_tbljoincond','joincolumn2','',rowno-1);
		if(colnm == 'tblcolumn_abvtblnm3')
		set_field_value('repqry_tbljoincond','joincolumn3','',rowno-1);
		if(colnm == 'tblcolumn_abvtblnm4')
		set_field_value('repqry_tbljoincond','joincolumn4','',rowno-1);
		if(colnm == 'tblcolumn_abvtblnm5')
		set_field_value('repqry_tbljoincond','joincolumn5','',rowno-1);
}





function preValidation(gridobj,rowno,colno,colnm,colval)
{
// cursor on first editable column of last row at that time if validation not required of that column 
// then this last row delete using this doOnPreValidation function can do
  var status=doOnPreValidation(gridobj,rowno,colno,colnm,colval); 
  return status;
}

function extra_cell_validation(gridobj,rowno,colno,colnm,colval)
{
// after validation of last editable column add blank row
//alert(gridobj+"   "+rowno+",   "+colno+",    "+colnm+",     "+colval);
	//alert(rowno);
  	var nocol = gridobj.getColumnCount();
	var gridTable = gridobj.getHeaderCol(nocol-1);

  	var status=doOnExtraCellValidation(gridobj,rowno,colno,colnm,colval);
  /*if(colnm=="tblnm" && !isBlank(colval))
         {   
		  
		     if(exeQryFlag==0)
                   {  
	   
					 var st="'"+colval+"'";
					 setValueToField('repqry_tbljoincond','selecttable',stm);
					 selecttablename=selecttablename+st+",";
					 
					  var lengthoff=Number(selecttablename.length);
						stm= selecttablename.substring(1, lengthoff-2);
					   
					// set_field_value('repqry_tbljoincond','selecttable',st,rowno); 
	   //setPropertyValue('repqry_tbljoincond','tblnm','column_type','ro');
                     }
					 else
					 {   
					        stm=get_field_value('repqry_tbljoincond','selecttable',rowno-1);
						 alert("afterex"+stm);
						 var st="'"+colval+"'";
						  
					      setValueToField('repqry_tbljoincond','selecttable',stm);
					     selecttablename=selecttablename+st+",";
					 
					     var lengthoff=Number(selecttablename.length);
						 stm= selecttablename.substring(1, lengthoff-2);
					 }
          }*/
	
	
	
	//alert('In Cell '+gridobj+" "+srObj);	  
	
	
	//coding for table type definition grid
	if(repqry_tbljoincondObj == gridobj && svflag == 0)
	{
		//alert(rowno);
		 var tablecode='';
		if(colnm == 'tqid' && !isBlank(colval))
		{
			tablecode = get_field_value('repqry_tbljoincond','tqid',rowno-1);
			var  chktable = "select count(*) from  qurybuilddefhdr  where qrybddef_tablecode = '"+tablecode+"' ";
			newExecuteQuery('qurybuilddefhdr' , '', "jsplib/exeLoadData.jsp","n","MAN",'detail', chktable);
			// newExecuteQuery("datafiltermap",'',"jsplib/exeLoadData.jsp","n","MAN",'detail',getdatatype);
			var resultcount = getResultData;
			if(resultcount == 0)
			{
				alert('Table Code Not Found');
				set_field_value('repqry_tbljoincond', 'tqid' , "" ,rowno-1);
				return false;
			}
			if(!isBlank(colval))
			{
				if(!isBlank(tqid1[1]) && colval != tqid1[1])
				{
					//code for checking the table code is changing from one table code to another code in table definition grid
					var queryid = document.getElementById('drqmhdr_defid').value;
					sresflg = 1;
					saveAndResume();
					var tbalias = get_field_value('repqry_tbljoincond','aliasname',Number(repqry_tbljoincondObj.getSelectedId())-1);
					var seq = Number(repqry_tbljoincondObj.getSelectedId());
					var qry = "select chktablealias('"+queryid+"','"+tqid1[3]+"',"+seq+") from dual";
					newExecuteQuery('repqry_tbljoincond' , '', "jsplib/exeLoadData.jsp","n","MAN",'detail', qry);
					//alert(getResultData);
					if(!isBlank(getResultData) && getResultData != 'Y')
					{
						alert('You Can Not Change Table Code Because Alias Name Of TableCode Is Used In This Table Or Field Definition Grid');
						set_field_value('repqry_tbljoincond','tblnm',tqid1[0],rowno-1);
						cellval = tqid1[1];//set_field_value('repqry_tbljoincond','tqid',tqid1[1],rowno-1);
						set_field_value('repqry_tbljoincond','tblnmtodisplay',tqid1[2],rowno-1);
						set_field_value('repqry_tbljoincond','aliasname',tqid1[3],rowno-1);
						sresflg = 1;
						saveAndResume();
						return true;
					}
					else
					{
						
						//deleteRow_fun();
						sresflg = 1;
						saveAndResume();
						return true;
					}	
					
				}
				else
				{
					//setTableQueryFields();
					//checking the code is duplicate or not
					var tqchk=0;
					for(var i=0;i<repqry_tbljoincondObj.getRowsNum()-1;i++)
					{
						if(get_field_value('repqry_tbljoincond','tqid',i) == colval && i != (rowno - 1))
						{
							tqchk = 1;
						}
					}
					
					
					if(tqchk == 0)
					{
						/*var tblstrng="";
						var tbnm = '',tbtype='',qrystr='';		
						for(var i=0;i<repqry_tbljoincondObj.getRowsNum()-1;i++)
						{
							
							tbnm   = get_field_value('repqry_tbljoincond','tqid',i);
							if(tbnm!="")
							{  
								tblstrng=tblstrng+""+tbnm+",";
							}
						}
						
						document.getElementById('tablenamelist').value = ","+tblstrng;*/
						//document.getElementById('querynamelist').value = ","+qrystr;
					}
					else if(tqchk == 1)
					{
						alert('Duplicate Record Found At Position'+rowno);
						return false;
					}
				}
			}
		}
		if((colnm == 'tblcolumn_joincolumn1' || colnm == 'tblcolumn_joincolumn2' || colnm == 'tblcolumn_joincolumn3' || colnm == 'tblcolumn_joincolumn4' ||colnm == 'tblcolumn_joincolumn5') && (rowno - 1) == 0)
		{
			if(!isBlank(colval))
			{
				alert('Value Is Not Required');
				cellval = '';				
			}
		}
		else
		{
			if(isBlank(colval))
			{
				//delete column values 
				deleteColumnValues(colnm,rowno);
			}
			else
			{
				//checking the column values provided sequentially or not
				var jnc1 = get_field_value('repqry_tbljoincond','tblcolumn_joincolumn1',rowno-1);
				var abc1 = get_field_value('repqry_tbljoincond','tblcolumn_abvtblnm1',rowno-1);
				var jnc2 = get_field_value('repqry_tbljoincond','tblcolumn_joincolumn2',rowno-1);
				var abc2 = get_field_value('repqry_tbljoincond','tblcolumn_abvtblnm2',rowno-1);
				var jnc3 = get_field_value('repqry_tbljoincond','tblcolumn_joincolumn3',rowno-1);
				var abc3 = get_field_value('repqry_tbljoincond','tblcolumn_abvtblnm3',rowno-1);
				var jnc4 = get_field_value('repqry_tbljoincond','tblcolumn_joincolumn4',rowno-1);
				var abc4 = get_field_value('repqry_tbljoincond','tblcolumn_abvtblnm4',rowno-1);
				var jnc5 = get_field_value('repqry_tbljoincond','tblcolumn_joincolumn5',rowno-1);
				var abc5 = get_field_value('repqry_tbljoincond','tblcolumn_abvtblnm5',rowno-1);
				var chkval=0;
				
				if(colnm == 'tblcolumn_joincolumn2')
				{
					if(isBlank(jnc1) || isBlank(abc1))
					{
						chkval = 1;
					}
				}
				if(colnm == 'tblcolumn_joincolumn3')
				{
					if((isBlank(jnc1) || isBlank(abc1)) || (isBlank(jnc2) || isBlank(abc2)))
					{
						chkval = 1;
					}
				}
				if(colnm == 'tblcolumn_joincolumn4')
				{
					if((isBlank(jnc1) || isBlank(abc1)) || (isBlank(jnc2) || isBlank(abc2)) || (isBlank(jnc3) || isBlank(abc3)))
					{
						chkval = 1;
					}
				}
				if(colnm == 'tblcolumn_joincolumn5')
				{
					if((isBlank(jnc1) || isBlank(abc1)) || (isBlank(jnc2) || isBlank(abc2)) || (isBlank(jnc3) || isBlank(abc3)) || (isBlank(jnc4) || isBlank(abc4)))
					{
						chkval = 1;
					}
				}
				
				
				if(chkval == 1)
				{
					alert('Provide Values In Previous Columns');	
					cellval = '';
					return true;
				}
				
			}
			
		}
		
		
		if((colnm == 'tblcolumn_abvtblnm1' || colnm == 'tblcolumn_abvtblnm2' || colnm == 'tblcolumn_abvtblnm3' || colnm == 'tblcolumn_abvtblnm4' ||colnm == 'tblcolumn_abvtblnm5') && (rowno - 1) != 0)
		{
			if(isBlank(colval))
			{
					deleteColumnValues(colnm,rowno);
			}
			else
			{
					var jnc1 = get_field_value('repqry_tbljoincond','tblcolumn_joincolumn1',rowno-1);
					var abc1 = get_field_value('repqry_tbljoincond','tblcolumn_abvtblnm1',rowno-1);
					var jnc2 = get_field_value('repqry_tbljoincond','tblcolumn_joincolumn2',rowno-1);
					var abc2 = get_field_value('repqry_tbljoincond','tblcolumn_abvtblnm2',rowno-1);
					var jnc3 = get_field_value('repqry_tbljoincond','tblcolumn_joincolumn3',rowno-1);
					var abc3 = get_field_value('repqry_tbljoincond','tblcolumn_abvtblnm3',rowno-1);
					var jnc4 = get_field_value('repqry_tbljoincond','tblcolumn_joincolumn4',rowno-1);
					var abc4 = get_field_value('repqry_tbljoincond','tblcolumn_abvtblnm4',rowno-1);
					var jnc5 = get_field_value('repqry_tbljoincond','tblcolumn_joincolumn5',rowno-1);
					var abc5 = get_field_value('repqry_tbljoincond','tblcolumn_abvtblnm5',rowno-1);
					var chkval=0;
					
					if(colnm == 'tblcolumn_abvtblnm1')
					{
						if(isBlank(jnc1))
						{
							chkval = 1;
						}
					}
					if(colnm == 'tblcolumn_abvtblnm2')
					{
						if((isBlank(jnc1) || isBlank(abc1)) || isBlank(jnc2))
						{
							chkval = 1;
						}
					}
					if(colnm == 'tblcolumn_abvtblnm3')
					{
						if((isBlank(jnc1) || isBlank(abc1)) || (isBlank(jnc2) || isBlank(abc2)) || isBlank(jnc3))
						{
							chkval = 1;
						}
					}
					if(colnm == 'tblcolumn_abvtblnm4')
					{
						if((isBlank(jnc1) || isBlank(abc1)) || (isBlank(jnc2) || isBlank(abc2)) || (isBlank(jnc3) || isBlank(abc3)) || isBlank(jnc4))
						{
							chkval = 1;
						}
					}
					if(colnm == 'tblcolumn_abvtblnm5')
					{
						if((isBlank(jnc1) || isBlank(abc1)) || (isBlank(jnc2) || isBlank(abc2)) || (isBlank(jnc3) || isBlank(abc3)) || (isBlank(jnc4) || isBlank(abc4)) || isBlank(jnc5))
						{
							chkval = 1;
						}
					}
					
					
					if(chkval == 1)
					{
						alert('Provide Values In Previous Columns');	
						cellval = '';
						return true;
					}
			}
			
		}
		
		
		
		
		
	}
	
	var tabletype= document.getElementById('drqmhdr_tabletype').value;
	
	//coding for field definition grid
	if(gridTable == "defrepqrymaptlr" && svflag == 0)
	{
		if(colnm=='drqm_fieldtype')//validations for field type column name
		{
			
			//alert(colval+" "+tabletype);
			//if(!isBlank(get_field_value('defrepqrymaptlr' , 'drqm_cealiascode' , (rowno - 1))) || !isBlank(get_field_value('defrepqrymaptlr' , 'drqm_expression' , (rowno - 1))))
			if(!isBlank(get_field_value('defrepqrymaptlr' , 'drqm_fieldalias' , (rowno - 1))) || !isBlank(get_field_value('defrepqrymaptlr' , 'drqm_expression' , (rowno - 1))))
			{
				alert('You Can Not Change The Field Type Because You Selected Values For This Row , Either Delete This Row Or Add New Row');
				cellval = fildtyp;
				return true;
			}
			else
			{
				var defid = document.getElementById('drqmhdr_defid').value;
				if(colval == 'DC')
				{
					 
	    			 setFieldDefinitionProperties(colval , defid);

				}
				if(colval != 'DC')
				{
					 setFieldDefinitionProperties(colval , defid);
					 
					//alert('Expression');
					if(colval == 'CD')
					{
						 //alert("!");
						 setPropertyValue('defrepqrymaptlr','drqm_expression','format_mask','dd/mm/yyyy');
						 setPropertyValue('defrepqrymaptlr','drqm_expression','datatype','date');	
						 //alert(""+getPropertyValue('defrepqrymaptlr','drqm_expression','datatype'));
					}
				}
				if(colval != 'CD')
				{
					setPropertyValue('defrepqrymaptlr','drqm_expression','format_mask','`');
					setPropertyValue('defrepqrymaptlr','drqm_expression','datatype','varchar2');	
				}
			}
			
			
		}
		if(colnm == 'drqm_fieldalias')
		{
			var gridcolval='';
			var chkflg =0;
			var qid = document.getElementById('drqmhdr_defid').value;
			//alert("in"+colnm+".............."+rowno);
			//alert(colnm+" "+get_field_value('defrepqrymaptlr','drqm_fieldtype',rowno-1));
			//studentfeechlntlrObj.cells(rowno,getColumnNo(studentfeechlntlrObj,'sft_latepayalwd')).getValue();
			
			/*if(!isBlank(colval))
			{
				if(codefield(colval))
				{
					alert('Only A-Z,0-9,_ Characters Allowed');	
					return false;
				}
			}*/
			
			
			if(get_field_value('defrepqrymaptlr','drqm_fieldtype',rowno-1) != 'DC')
			{
				if(chkDotInExprss(colval))
				{
					alert("Alias Name Do Not Contain .");
					return false;
				}
				else
				{
					//set_field_value('defrepqrymaptlr','drqm_fieldalias',colval,rowno-1);
					set_field_value('defrepqrymaptlr','drqm_cealiascode',colval,rowno-1)
					/*if(!checkColumnUnique(qid,colval,'alias' ,rowno-1))
					{
						alert('Alias Name Must Be Unique');
						return false;
					}*/
				}
			}
			if(!isBlank(colval) && !isBlank(fldid[0]))
			{
				 //var flds = get_field_value('defrepqrymaptlr','drqm_select',rowno-1);
				 var dfmobj   =  getGridObject('datafiltermap');
				 //var colmnval =  dfmobj.collectValues(getColumnNo(dfmobj,"dfm_aliasname"))+",";
				 var colmnval =  ","+dfmobj.collectValues(getColumnNo(dfmobj,"dfm_aliascode"))+",";
				 var qtype 	  =  document.getElementById('drqmhdr_querytype').value;
				 var grpcomb  =  document.getElementById('drqmhdr_groupcombt').value;
				 var grp1val='',grp2val='',grp3val='',grp4val='',grp5val='';
				 var grpobj   =  getGridObject('groupingsets');
				// var tempcol = colval;
				 //alert(colmnval);
				 
				 
				 //code for checking the data column/expression data is changed or not
				 if(fldid[0] != colval)
				 {
					//alert(colmnval.indexOf(colval+","));
					if(colmnval.indexOf(","+fldid[0]+",") >= 0)
					{
						alert('You Selected This Column Field In Filter Definition Grid, So You Can Not Change');	
						//set_field_value('defrepqrymaptlr','drqm_cealiascode',fldid[0],Number(rowno)-1);
						cellval=fldid[0];
						set_field_value('defrepqrymaptlr','drqm_fieldalias',fldid[1],Number(rowno)-1);
					    set_field_value('defrepqrymaptlr','drqm_cename',fldid[2],Number(rowno)-1);
					}
					else
					{
						if(qtype != 'OD')
						{
							if(grpcomb == 'GS')
							{
								grp1val = grpobj.collectValues(getColumnNo(grpobj ,"gs_group1"))+",";
								grp2val = grpobj.collectValues(getColumnNo(grpobj ,"gs_group2"))+",";
								grp3val = grpobj.collectValues(getColumnNo(grpobj ,"gs_group3"))+",";
								grp4val = grpobj.collectValues(getColumnNo(grpobj ,"gs_group4"))+",";
								grp5val = grpobj.collectValues(getColumnNo(grpobj ,"gs_group5"))+",";
								
								//alert(grp1val);
								if(grp1val.indexOf(fldid[0]+",") >= 0 || grp2val.indexOf(fldid[0]+",") >= 0 || grp3val.indexOf(fldid[0]+",") >= 0 || grp4val.indexOf(fldid[0]+",") >= 0 || grp5val.indexOf(fldid[0]+",") >= 0)
								{
									alert('You Selected This Column Field In Grouping Sets Grid,So You Can Not Change');	
									cellval=fldid[0];
									set_field_value('defrepqrymaptlr','drqm_fieldalias',fldid[1],Number(rowno)-1);
									set_field_value('defrepqrymaptlr','drqm_cename',fldid[2],Number(rowno)-1);
								}
								
							}
						
						}
						else
						{
							fldid[0] = colval;
							fldid[1] = get_field_value('defrepqrymaptlr','drqm_fieldalias',Number(rowno)-1);
							fldid[2] = get_field_value('defrepqrymaptlr','drqm_cename',Number(rowno)-1);
						}
					
					}
					
				 }
			}
			
			
			
			
			for(var i=0;i<defrepqrymaptlrObj.getRowsNum();i++)
			{
				//gridcolval = get_field_value('defrepqrymaptlr','drqm_cealiascode',i);
				gridcolval = get_field_value('defrepqrymaptlr','drqm_fieldalias',i);
				if(gridcolval == colval && i != (rowno -1))
				{
					chkflg=1;
				}
			}
			
			if(chkflg == 1)
			{
				//showAlert("Duplicate Row Value!","","",1);
				//set_field_value('defrepqrymaptlr','drqm_cealiascode','',rowno-1);
				alert('Duplicate Record Found At Position'+rowno);
				return false;
			}
		}
		if(colnm == 'drqm_fieldalias')
		{
			
			if(!isBlank(colval))
			{
				var no = colval.charAt(0);
				if(codefield(colval))
				{
					alert('Only A-Z,0-9,_ Characters Allowed');	
					return false;
				}
				else 
				{
					if((no >=0 && no <= 9) || no == '-')
					{
						alert("Digits From 0-9 Or '-' Not Allowed At First Position");	
						return false;
					}
				}
			
			}
			
			
			
			
						
			var chkdup=0;
			for(var i=0;i<(defrepqrymaptlrObj.getRowsNum()-1);i++)
			{
				//alert(i);
				
				if((get_field_value('defrepqrymaptlr','drqm_fieldalias',i) == colval) && (i != (rowno-1)))
				{
						chkdup = 1;				
				}
			}
			
			if(chkdup == 1)
			{
				alert('Duplicate Record Found Position At '+(rowno));
				return false;
			}
		}
		if(colnm == 'drqm_cename')
		{
			var qry ='';
			if(get_field_value('defrepqrymaptlr','drqm_fieldtype',rowno-1) != 'DC')
			{
				/*if(chkDotInExprss(colval))
				{
					alert("title Do Not Contain '.'");
					return false;
				}
				else
				{
					for(var i=0;i<defrepqrymaptlrObj.getRowsNum();i++)
					{
						gridcolval = get_field_value('defrepqrymaptlr','drqm_cename',i);
						if(gridcolval == colval && i != (rowno -1))
						{
							chkflg=1;
						}
					}
					
					if(chkflg == 1)
					{
						//showAlert("Duplicate Row Value!","","",1);
						set_field_value('defrepqrymaptlr','drqm_cename','',rowno-1);
						alert('Duplicate Record Found At Position'+rowno);
						return false;
					}
					else if(!checkColumnUnique(qid,colval,'title' , rowno -1))
					{
						alert('Column Title  Must Be Unique');
						return false;
					}
				}*/
			}
			else
			{
				/*var dfid = document.getElementById('drqmhdr_defid').value;
				//checking for title don't allow to change if field type is data column
				var alival = get_field_value('defrepqrymaptlr','drqm_cealiascode',rowno-1);
				qry = "select get_tablecolumntitle('"+alival+"','defrepqrymaptlr' , '"+dfid+"') from dual ";
				newExecuteQuery('defrepqrymaptlr' , 'drqm_cename', "jsplib/exeLoadData.jsp","n","MAN",'detail', qry);
		//		alert(getResultData);
				if(alival != getResultData)
				{
						alert('You Can Not Change The Title Name ,If Field Type Is Data Column');
						cellval = getResultData;
						return true;
				}
				else
				{
					return true;
				}*/
			}
		}
		
		
		if(colnm == 'drqm_summary1')//validations for summary1 column
		{
			
			var summ2 = get_field_value('defrepqrymaptlr','drqm_summary2',rowno-1);
			var summ3 = get_field_value('defrepqrymaptlr','drqm_summary3',rowno-1);
			
			var qtyp = document.getElementById('drqmhdr_querytype').value;
			var gsum = document.getElementById('drqmhdr_grandsum').checked;
			//alert(qtyp+" "+gsum);
			if(qtyp == 'OD')
			{
				if(gsum == 0)
				{
					alert('If Query Type Is Only Details Then You Must Check Grand Summary Required Checkbox, Otherwise There Is No Use Of Summary Functions');
					cellval = 'N';
					return true;
				}
					
			}
			if((get_field_value('defrepqrymaptlr','drqm_select',rowno-1)) == 0)
			{
				cellval='N';
				alert('If The CheckBox Is Not Checked Of Display Column Then , You Can Not Select Summary Functions');
				return true;
			}
			if(document.getElementById('drqmhdr_querytype').value == 'DS' || document.getElementById('drqmhdr_querytype').value == 'OS')
			{
				if(get_field_value('defrepqrymaptlr','drqmalsogrpfld',rowno-1) == 'Y')
				{
					if(!isBlank(colval) && colval != 'N')
					{
						alert('If You Query Type Is Details With Group Summary Or Only Summary,Then Both Is A Group Field And Summary Functions Not Allowed');	
						cellval = 'N';
						return true;
					}
				}
			}
			if(!isBlank(summ2) && summ2 != 'N')
			{
				//alert(summ2);
				if(summ2 == colval)
				{
					alert('You Can Not Select Same Aggregate Functions For Same Row');
					cellval = 'N';
					return true;
				}
			}
			if(!isBlank(summ3) && summ3 != 'N')
			{
				if(summ3 == colval)
				{
					alert('You Can Not Select Same Aggregate Functions For Same Row');
					cellval = 'N';
					return true;
				}
			}
			else
			{
				checkColumnType(rowno, colval);
			}
				
			
		}
		if(colnm == 'drqm_summary2' && !isBlank(colval))
		{
			var summ1 = get_field_value('defrepqrymaptlr','drqm_summary1',rowno-1);
			var summ2 = get_field_value('defrepqrymaptlr','drqm_summary2',rowno-1);
			var summ3 = get_field_value('defrepqrymaptlr','drqm_summary3',rowno-1);
			
			if(document.getElementById('drqmhdr_querytype').value == 'DS' || document.getElementById('drqmhdr_querytype').value == 'OS')
			{
				if(get_field_value('defrepqrymaptlr','drqmalsogrpfld',rowno-1) == 'Y')
				{
					if(!isBlank(colval) && colval != 'N')
					{
						alert('If You Query Type Is Details With Group Summary Or Only Summary,Then Both Is A Group Field And Summary Functions Not Allowed');	
						cellval = 'N';
						return true;
					}
				}
				if(document.getElementById('drqmhdr_querytype').value == 'OS')
				{
					/*if(get_field_value('defrepqrymaptlr','drqmalsogrpfld',rowno-1) == 'N')
					{
						if(!isBlank(colval) && colval == 'N')
						{	
							 alert('If Query Type Is Only Summary ,Then You Must Select Summary Functions');
							 return false;
						}
					}*/
				}
			}
			if((summ1 == ''))
			{
				cellval='N';
				alert('Select Aggregate Functions In Summary 1 Column');
				return true;
			}
			if(summ1 == summ2  && summ2 != 'N')
			{
				alert('You Can Not Select Same Aggregate Functions For Same Row');
				return false;
			}
			if(!isBlank(summ3) && summ3 != 'N')
			{
				if(summ3 == colval)
				{
					alert('You Can Not Select Same Aggregate Functions For Same Row');
					cellval = 'N';
					return true;
				}
			}
			else
			{
				checkColumnType(rowno, colval);
			}
			
			
		}
		if(colnm == 'drqm_summary3')
		{
			var summ1 = get_field_value('defrepqrymaptlr','drqm_summary1',rowno-1);
			if(document.getElementById('drqmhdr_querytype').value == 'DS' || document.getElementById('drqmhdr_querytype').value == 'OS')
			{
				if(get_field_value('defrepqrymaptlr','drqmalsogrpfld',rowno-1) == 'Y')
				{
					if(!isBlank(colval) && colval != 'N')
					{
						alert('If You Query Type Is Details With Group Summary Or Only Summary,Then Both Is A Group Field And Summary Functions Not Allowed');	
						cellval = 'N';
						return true;
					}
				}
			}
			if(summ1 == '')
			{
				cellval='N';
				alert('Select Aggregate Functions In Summary 1 Column');
				return true;
			}
			else
			{
				var summ2 = get_field_value('defrepqrymaptlr','drqm_summary2',rowno-1);
				if(summ2 == '')
				{
					cellval='N';
					alert('Select Aggregate Functions In Summary 2 Column');
					return true;
				}
				else if(colval != 'N')
				{
					if(summ1 == colval || summ2 == colval)
					{
						alert('You Can Not Select Same Aggregate Functions For Same Row');
						return false;
					}
				}
				else
				{
					checkColumnType(rowno, colval);
				}
				
			}
			
		}
		
		if(colnm == 'drqm_expression')
		{
			
			var ft =  get_field_value('defrepqrymaptlr','drqm_fieldtype',rowno-1);
			//alert(ft);
			if((!isBlank(colval)) && (ft == 'DC'))
			{
				alert('If The Field Type Is Data Column ,Then You Can Not Enter Expression');
				//set_field_value('defrepqrymaptlr','drqm_expression','',Number(rowno)-1);
				cellval = '';
			}
			
			if(ft == 'CS')
			{
				 var sflag=0;
				 for(var i=0;i<colval.length;i++)
				 {
					if(colval.charAt(i) == "'")	
					{
						sflag = 1;
						break;
					}
					 
				 }
				 
				 if(sflag == 1)
				 {
					alert('Single Quotes Not Allowed');
					cellval = '';
					return false;
				 }
				
			}
			if(ft == 'CN')
			{
				
				if(!isNumeric(colval))
				{
					alert('Only 0-9 Or Dot Is Allowed');
					return false;
				}
				
			}
			
		}
		
		/*if(colnm == 'drqm_cename')
		{
			var ft =  get_field_value('defrepqrymaptlr','drqm_fieldtype',rowno-1);
			if(ft == 'DC')
			{
				alert('If The Field Type Is Data Column ,Then You Can Not Enter');
				//set_field_value('defrepqrymaptlr','drqm_expression','',Number(rowno)-1);
				cellval = '';
			}
		}*/
		
		
		
		if(colnm == 'drqm_dispseq')
		{
			
			var de = get_field_value('defrepqrymaptlr','drqm_dispseq',rowno-1);	
			//alert(de);
			//alert(get_field_value('defrepqrymaptlr','drqm_select',rowno-1));
			if(get_field_value('defrepqrymaptlr','drqm_select',rowno-1) == 1)
			{
			//	alert(de);
				if(de == '')
				{
					alert('If Display CheckBox Is Checked , Then Display Sequence Field Is Required');
					return false;
				}
				else if(!isBlank(de) && Number(de) <= 0)
				{
					alert('Enter Positive Value');
					return false;
				}
			}
			else if(get_field_value('defrepqrymaptlr','drqm_select',rowno-1) == 0)
			{
				if(!isBlank(colval))
				{
					alert('If Display CheckBox Is Not Checked ,Then You Can Not Give Values');
					cellval='';
				}
			}
			
			
			
		}
		if(colnm == 'drqm_sortorder' || colnm == 'drqm_sortby' || colnm == 'drqm_width' || colnm == 'drqm_align')
		{
			if(get_field_value('defrepqrymaptlr','drqm_select',rowno-1) == 0 && !isBlank(colval))
			{
				alert('If Display CheckBox Is Not Checked ,Then You Can Not Give Values');
				//set_field_value('defrepqrymaptlr',colnm,'',rowno-1);
				cellval='';
			}
			if(colnm == 'drqm_sortorder' || colnm == 'drqm_width')
			{
				if(!isBlank(colval) && Number(colval) <= 0)
				{
					alert('Enter Positive Value');
					return false;
				}
				if(colnm == 'drqm_sortorder')
				{
					if(isBlank(colval))
					{
						set_field_value('defrepqrymaptlr','drqm_sortby','',	rowno-1);									
					}
				}
			}
		}
		
		
		if(colnm == 'drqmalsogrpfld')
		{
			
			if(get_field_value('defrepqrymaptlr','drqmalsogrpfld',rowno-1) == 'N')
			{
				set_field_value('defrepqrymaptlr','drqm_alsogrpfld','N',rowno-1);
				sresflg = 1;
				saveAndResume();
				//alert(cellval);
				/*cellval = 'Y';
				set_field_value('defrepqrymaptlr','drqm_alsogrpfld','Y',rowno-1);
				//var updateqry = "update defrepqrymaptlr set drqm_alsogrpfld='Y' where" ;
				//newExecuteQuery('defrepqrymaptlr' , '', "jsplib/exeLoadData.jsp","n","MAN",'maseter', qry);

				saveAndResume();
				//alert(cellval);
				cellval = 'N';
				set_field_value('defrepqrymaptlr','drqm_alsogrpfld','N',rowno-1);
				var queryid = document.getElementById('drqmhdr_defid').value;
				var tbalias = get_field_value('defrepqrymaptlr','drqm_cealiascode',rowno-1);
				//alert(tbalias);
				var qry = "select validate_field('"+queryid+"','"+tbalias+"','G') from dual";
				newExecuteQuery('defrepqrymaptlr' , '', "jsplib/exeLoadData.jsp","n","MAN",'master', qry);
				//alert(getResultData);
				if(getResultData != 'Y')
				{
					alert(getResultData);
					cellval='Y';
					set_field_value('defrepqrymaptlr','drqm_alsogrpfld','Y',rowno-1);
					//saveAndResume();
				}
				else
				{
					cellval='N';
					set_field_value('defrepqrymaptlr','drqm_alsogrpfld','N',rowno-1);
					saveAndResume();	
				}*/
				
			}
			if(get_field_value('defrepqrymaptlr','drqmalsogrpfld',rowno-1) == 'Y')//code for when doing the group field yes
			{
				
				set_field_value('defrepqrymaptlr','drqm_alsogrpfld','Y',rowno-1);
				sresflg = 1;
				saveAndResume();
				var queryid = document.getElementById('drqmhdr_defid').value;
				//var tbalias = get_field_value('defrepqrymaptlr','drqm_cealiascode',rowno-1);
				var tbalias = get_field_value('defrepqrymaptlr','drqm_fieldalias',rowno-1);
				//alert(tbalias);
				var qry = "select validate_field('"+queryid+"','"+tbalias+"','H') from dual";
				newExecuteQuery('defrepqrymaptlr' , '', "jsplib/exeLoadData.jsp","n","MAN",'detail', qry);
				//alert(getResultData);
				if(!isBlank(getResultData) && getResultData != 'Y')
				{
					alert(getResultData);
					cellval = 'N';
					set_field_value('defrepqrymaptlr','drqm_alsogrpfld','N',rowno-1);
					sresflg = 1;
					saveAndResume();
				}
				else
				{
					sresflg = 1;
					saveAndResume();	
				}
				
			}
			
			
			
			
			
			
			
			/*if(get_field_value('defrepqrymaptlr','drqm_select',rowno-1) == 1)
			{
				if(get_field_value('defrepqrymaptlr','drqm_alsogrpfld',rowno-1) == 'N')
				{
					alert('If Display Checkbox Is Checked Then ,Is A Group Field Must Be Yes');
					//set_field_value('defrepqrymaptlr','drqm_alsogrpfld','Y',rowno-1);
					cellval = 'Y';
				}
				
			}
			else
			{
				if(colval == 'N')
				{
					
					cellval = 'Y';
					saveAndResume();
					cellval = 'N';
					var queryid = document.getElementById('drqmhdr_defid').value;
					var tbalias = get_field_value('defrepqrymaptlr','drqm_cealiascode',rowno-1);
					//alert(tbalias);
					var qry = "select validate_field('"+queryid+"','"+tbalias+"','G') from dual";
					newExecuteQuery('defrepqrymaptlr' , '', "jsplib/exeLoadData.jsp","n","MAN",'detail', qry);
					//alert(getResultData);
					if(getResultData != 'Y')
					{
						alert(getResultData);
						cellval = 'Y';
						//saveAndResume();
					}
					else
					{
						
						saveAndResume();	
					}
					
				}
			}
			*/
			/*if(document.getElementById('drqmhdr_querytype').value == 'DS' || document.getElementById('drqmhdr_querytype').value == 'OS')
			{
			
				if(get_field_value('defrepqrymaptlr','drqmalsogrpfld',rowno-1) == 'Y' )
				{
					//set_field_value('defrepqrymaptlr','drqm_alsogrpfld','Y',rowno-1);
						var isgrpmsg='';
						if(get_field_value('defrepqrymaptlr','drqm_summary1',rowno-1) != 'N' && get_field_value('defrepqrymaptlr','drqm_summary1',rowno-1) != '')
						{
							//set_field_value('defrepqrymaptlr','drqm_sortby','',Number(rowId)-1)
							isgrpmsg = isgrpmsg + ',Summary1';
						}
						if(get_field_value('defrepqrymaptlr','drqm_summary2',rowno-1) != 'N' && get_field_value('defrepqrymaptlr','drqm_summary2',rowno-1) != '')
						{
							//set_field_value('defrepqrymaptlr','drqm_sortby','',Number(rowId)-1)
							isgrpmsg = isgrpmsg + ',Summary2';
						}
						if(get_field_value('defrepqrymaptlr','drqm_summary3',rowno-1) != 'N' && get_field_value('defrepqrymaptlr','drqm_summary3',rowno-1) != '')
						{
							//set_field_value('defrepqrymaptlr','drqm_sortby','',Number(rowId)-1)
							isgrpmsg = isgrpmsg + ',Summary3';
						}
						
						if(!isBlank(isgrpmsg))
						{
							isgrpmsg = isgrpmsg.substring(1,isgrpmsg.length);
							alert('Functions For Summary Columns Can Not Select ,If Query Type Details With Group Summary Or Only Summary');
							cellval='N';
							set_field_value('defrepqrymaptlr','drqm_alsogrpfld','N',rowno-1);
							saveAndResume();
						}
						else
						{
							set_field_value('defrepqrymaptlr','drqm_summary1','N',rowno-1);
							set_field_value('defrepqrymaptlr','drqm_summary2','N',rowno-1);
							set_field_value('defrepqrymaptlr','drqm_summary3','N',rowno-1);
							saveAndResume();
						}
				}
			}*/
			
			
			/*if(get_field_value('defrepqrymaptlr','drqm_select',rowno-1) == 0)
			{
				//alert("1");
				if(get_field_value('defrepqrymaptlr','drqm_alsogrpfld',rowno-1) == 'Y')
				{
					alert('If Display Checkbox Is UnChecked Then ,Is A Group Field Must Be No');
					//set_field_value('defrepqrymaptlr','drqm_alsogrpfld','N',rowno-1);
					cellval = 'N';
				}
			}*/
					
			
		}
		if(colnm=='drqm_dispseq' && colval!='')
		{
			   if(!chkSequnce(colnm , rowno , colval))
			   		return false;
		}
		if(colnm=='drqm_sortorder' && colval!='')
		{
			   if(!chkSequnce(colnm , rowno , colval))
			   		return false;
		}
		
		
		
		
	}
	
	
	//coding for filter definition grid
	var datamap = getGridObject('datafiltermap');
	if(datamap == gridobj && svflag == 0)
	{
		/*var qry = "select drqm_tablecode,drqm_colomncode,drqm_expression,drqm_cealiascode,(select get_tablecolumntitle(drqm_cealiascode) from dual) title from defrepqrymaptlr"+
" where drqm_cealiascode= %dfm_aliasname and drqm_defid=%dfm_defid and drqm_select = 'Y'";*/
		
		
		if(colnm == 'dfm_filteron')
		{
			var fon = get_field_value('datafiltermap','dfm_filteron',rowno-1);	
			
			//if(!isBlank(get_field_value('datafiltermap','dfm_aliasname',rowno-1)))
			if(!isBlank(get_field_value('datafiltermap','dfm_aliascode',rowno-1)))
			{
				alert('You Can Not Change Filter On Because You Selected Alias Name For This Row,Either Delete This Row Or Add New Row');
				cellval=filton;
				return true;
			}
			else
			{
			
				var defid = document.getElementById('drqmhdr_defid').value;
				if(fon == 'EP')
				{
					setDataFilterProperties(fon , defid);
				}
				if(fon == 'DC')
				{
					setDataFilterProperties(fon , defid);
				}
				if(fon == 'A')
				{
					setDataFilterProperties(fon , defid);
				}
				if(fon == 'AG')
				{
					setDataFilterProperties(fon , defid);
				}
			}
			
		}
		if(colnm == 'dfm_aliascode')
		{
			if(get_field_value('datafiltermap','dfm_filteron', rowno-1) == 'EP')
			{
				
				if(chkDotInExprss(colval))
				{
					alert("Alias Name Do Not Contain .");
					return false;
				}
				else
				{
					/*var alsval = get_field_value('datafiltermap','dfm_aliasname', rowno-1);	
					var qry  = "select count(*) from defrepqrymaptlr where drqm_cealiascode = '"+alsval+"' ";	
					newExecuteQuery("defrepqrymaptlr",'',"jsplib/exeLoadData.jsp","n","MAN",'detail',qry);
					
					if(Number(getResultData) > 0)
					{
						alert('Alias Name Must Be Unique');
						cellval = '';
						return false;
					}
					else
					{
						qry ="select count(*) from datafiltermap where dfm_aliasname = '"+alsval+"' "; 
						newExecuteQuery("datafiltermap",'',"jsplib/exeLoadData.jsp","n","MAN",'detail',qry);
						if(Number(getResultData)>0)
						{
							alert('Alias Name Must Be Unique');
							cellval = '';
							return false;
						}
					}*/
					
				}
			}
			//return true;
			//console.log(get_field_value('datafiltermap','dfm_filteron', rowno-1));
			if(get_field_value('datafiltermap','dfm_filteron', rowno-1) == 'EP' || get_field_value('datafiltermap','dfm_filteron', rowno-1) == 'A' || get_field_value('datafiltermap','dfm_filteron', rowno-1) == 'AG')
			{
				set_field_value('datafiltermap','dfm_aliasname',colval,rowno-1);
			}
		}

		
		if(colnm == "dfm_cmpoprtr" && !isBlank(colval))//code for comparison operator
		{
			
			
				var fltrtblcde=get_field_value('datafiltermap','dfm_tablecode',rowno-1); 
				var fltrclcde=get_field_value('datafiltermap','dfm_columncode',rowno-1);
				//var alval  = get_field_value('datafiltermap','dfm_aliasname', rowno-1);
				var alval  = get_field_value('datafiltermap','dfm_aliascode', rowno-1);
				if(alval != '')
				{
					var getdatatype="select get_fieldtype('"+alval+"') from dual";
					
					newExecuteQuery("datafiltermap",'',"jsplib/exeLoadData.jsp","n","MAN",'detail',getdatatype);
					var dtp=getResultData;
					//alert(dtp);
					
						if(dtp == 'D')
						{ //alert(getResultData);
							setPropertyValue('datafiltermap','dfm_valuefrom','lovqry','commondatelov');
							setPropertyValue('datafiltermap','dfm_valueto','lovqry','commondatelov');
							setPropertyValue('datafiltermap','dfm_valueto','format_mask','dd/mm/yyyy');
							setPropertyValue('datafiltermap','dfm_valuefrom','format_mask','dd/mm/yyyy');
							setPropertyValue('datafiltermap','dfm_valueto','datatype','date');
							setPropertyValue('datafiltermap','dfm_valuefrom','datatype','date');
							//alert(getPropertyValue('datafiltermap','dfm_valuefrom','format_mask'));
						}
						else
						{
							setPropertyValue('datafiltermap','dfm_valuefrom','lovqry','commonlov');
							setPropertyValue('datafiltermap','dfm_valueto','lovqry','commonlov');   
							setPropertyValue('datafiltermap','dfm_valueto','format_mask','`');
							setPropertyValue('datafiltermap','dfm_valuefrom','format_mask','`');
							setPropertyValue('datafiltermap','dfm_valueto','datatype','varchar2');
							setPropertyValue('datafiltermap','dfm_valuefrom','datatype','varchar2');
						}
						setFromToColumn(colval);
				}
				else
				{
						alert('Select Alias Name And Then Select Comparison Operator');
						cellval='';
				}
				
				
				if((colval != 'NOT BETWEEN') && (colval != 'BETWEEN'))
				{
					if(colval == 'IS NOT NULL' || colval == 'IS NULL')
					{
						if(!isBlank(get_field_value('datafiltermap','dfm_valuefrom',rowno-1)) || !isBlank(get_field_value('datafiltermap','dfm_valueto',rowno-1)))
						{
							if(confirm('If You Changing The Comparison Operator ,And If You Defined The Values In Value From And Value To Column ,Then Both Will Cleared \n\n Do  You Want To Continue'))
							{
								set_field_value('datafiltermap','dfm_valueto','',rowno-1);
								set_field_value('datafiltermap','dfm_valuefrom','',rowno-1);
								return true;
							}
							else
							{
								cellval = comoper;
								setFromToColumn(comoper);
								return true;
							}
						}
					}
					else
					{
						if(!isBlank(get_field_value('datafiltermap','dfm_valueto',rowno-1)))
						{		
							if(confirm('If You Changing The Comparison Operator , Then Value Of Value To Column Will Cleared \n\n Do You Want To Continue'))
							{
								set_field_value('datafiltermap','dfm_valueto','',rowno-1);
								return true;
							}
							else
							{
								cellval = comoper;
								setFromToColumn(comoper);
								return true;
							}
						}
					}
					
				}
				
		}
		if(colnm == 'dfm_valuefrom' )//&& !isBlank(colval)
		{
			var ftype = get_field_value('datafiltermap','dfm_filteron',rowno-1);
			if(ftype == 'DC')
			{
				var com = get_field_value('datafiltermap','dfm_cmpoprtr',rowno-1);
				if(com != 'IN' && com != 'NOT IN')
				{
					//checking the field type 
					var aliasname = get_field_value('datafiltermap','dfm_aliasname',rowno-1);
					//var aliasname = get_field_value('datafiltermap','dfm_aliascode',rowno-1);
					var chkqry = "select get_fieldtype('"+aliasname+"') from dual";
					newExecuteQuery("datafiltermap",'',"jsplib/exeLoadData.jsp","n","MAN",'detail', chkqry);
					
					
					var dtype = getResultData;
					var btype = validateFunction(dtype , colval);
					if(btype == false && dtype == 'N')
					{
						alert('From Value Must Be Numeric');
						cellval = '';
						return false;
					}
				}
				else if(com == 'IN' || com == 'NOT IN')
				{
						
					if(colval.indexOf('(') == -1 || colval.indexOf(')') == -1)
					{
						alert('If You Select Comparison Operator IN Or NOT IN ,Then You Must Provide Brackets');
						return false;
					}
						
					
				}
				/*if(btype == false && dtype == 'C')
				{
					alert('From Value Must Be Character');
					cellval='';
					return false;
				}*/
				
			}
			var comope = get_field_value('datafiltermap','dfm_cmpoprtr',rowno-1);
			if(isBlank(comope))
			{
				alert('Please Select Comparison Operator For This Row');	
			}
			
			
			
		}
		if(colnm == 'dfm_valueto' )
		{
			var ftype = get_field_value('datafiltermap','dfm_filteron',rowno-1);
			if((ftype == 'DC')&&!isBlank(colval))
			{
				var aliasname = get_field_value('datafiltermap','dfm_aliasname',rowno-1);
				var chkqry = "select get_fieldtype('"+aliasname+"') from dual";
				newExecuteQuery("datafiltermap",'',"jsplib/exeLoadData.jsp","n","MAN",'detail', chkqry);
				
				var dtype = getResultData;
				var btype = validateFunction(dtype , colval);
				if(btype == false && dtype == 'N')
				{
					alert('From Value Must Be Numeric');
					cellval = '';
					return false;
				}
				/*if(btype == false && dtype == 'C')
				{
					alert('From Value Must Be Character');
					cellval='';
					return false;
				}*/
				
			}
			var compope = get_field_value('datafiltermap','dfm_cmpoprtr',rowno-1);
			if(!isBlank(compope) && compope != 'BETWEEN' && compope !='NOT BETWEEN')
			{
				if(!isBlank(compope))
				{
					alert('Value To Not Required');
					cellval = '';
					return true;
				}
			}
			
		}
		if(colnm == 'dfm_expression' )//&& !isBlank(colval)
		{
				
			var ftype = get_field_value('datafiltermap','dfm_filteron',rowno-1);
			if(ftype == 'DC' || ftype == 'AG')
			{
				if(colval != '')
				{
					alert('If Filter On Is Data Column Or Aggregate Then You Can Not Enter Expression');	
					cellval = '';
				}
			}
			if(ftype == 'A')
			{
				var alcode = get_field_value('datafiltermap','dfm_aliascode',rowno-1);
				var defid = document.getElementById('drqmhdr_defid').value;
				if(!isBlank(colval))
				{
					//checking the expression
					qry = "select drqm_expression from defrepqrymaptlr where drqm_fieldalias='"+alcode+"' and drqm_defid='"+defid+"'";						
					newExecuteQuery("datafiltermap",'dfm_expression',"jsplib/exeLoadData.jsp","n","MAN",'detail', qry);
					if(!isBlank(getResultData))
					{
						if(trim(getResultData) != colval)	
						{
							alert('Do Not Change The Expression');
							return false;
						}
						else
						{
							return true;	
						}
						
					}
				}
			}
			
		}
		if(colnm == 'dfm_title')//code for title column 
		{
			var ftype = get_field_value('datafiltermap','dfm_filteron',rowno-1);	
			//var alcode = get_field_value('datafiltermap','dfm_aliasname',rowno-1);
			var alcode = get_field_value('datafiltermap','dfm_aliascode',rowno-1);
			var defid = document.getElementById('drqmhdr_defid').value;
			var qry = '';
			if(ftype == 'DC' || ftype == 'A')
			{
				if(!isBlank(colval))
				{
					qry = "select drqm_cename from defrepqrymaptlr where drqm_fieldalias='"+alcode+"' and drqm_defid='"+defid+"' ";
					newExecuteQuery("datafiltermap",'dfm_title',"jsplib/exeLoadData.jsp","n","MAN",'detail', qry);
					//alert(getResultData);
					if(!isBlank(getResultData))
					{
					//	alert(trim(getResultData));
						if(trim(getResultData) != colval)	
						{
							alert('Title Of This Row Must Match With Field Definition Grid For Alias');
							return false;
						}
						else
						{
							return true;	
						}
						
					}
				}
			}
		}
		
	}
	
	var gsets = getGridObject("groupingsets");
	if(gridobj == gsets && svflag == 0)
	{
		var qrystr = '';
			//alert(qrystr+" "+colnm+" "+getResultData)
		
		var btype = '';
		
			if(colnm == 'gs_tablealiasname1')
			{
				if(isBlank(colval))
				{
					set_field_value('groupingsets','gs_group1','', rowno - 1);
					//set_field_value('groupingsets', 'gs_expression1' ,'', rowno - 1);
				}
				else
				{
					btype = checkColumnValue(colval , 1 , rowno-1);
					if(btype == false)
					{
						alert('Same Row Do Not Contain Same Column Title');	
						return false;
					}
				}
			}

			if(colnm == 'gs_tablealiasname2')
			{
				if(isBlank(colval))
				{
					set_field_value('groupingsets','gs_group2','', rowno - 1);
					//set_field_value('groupingsets','gs_expression2','', rowno - 1);
					//setExpression('gs_expression2' , 'gs_group2' , rowno - 1);
				}
				else
				{
					btype = checkColumnValue(colval , 2 , rowno-1);
					if(btype == false)
					{
						alert('Same Row Do Not Contain Same Column Title');	
						return false;
					}
					else
					{
							
						btype = checkIsColumnNull(2,rowno-1);
						if(btype == true)
						{
							set_field_value('groupingsets','gs_group2','', rowno - 1);
							cellval = '';
							alert('Please Provide Columns In Previous Groups');
							
						}
					}
				}
				
			}
			
			
			if(colnm == 'gs_tablealiasname3')
			{
				if(isBlank(colval))
				{
					set_field_value('groupingsets','gs_group3','', rowno - 1);
					//set_field_value('groupingsets','gs_expression3','', rowno - 1);
					//setExpression('gs_expression3' , 'gs_group3' , rowno - 1);
				}
				else
				{
					btype = checkColumnValue(colval , 3 , rowno-1);
					if(btype == false)
					{
						alert('Same Row Do Not Contain Same Column Title');	
						return false;
					}
					else
					{
						btype = checkIsColumnNull(3,rowno-1);
						if(btype == true)
						{
							set_field_value('groupingsets','gs_group3','', rowno - 1);
							cellval = '';
							alert('Please Provide Columns In Previous Groups');
						}
					}
				}
				
			}
			
			
			if(colnm == 'gs_tablealiasname4')
			{
				
				if(isBlank(colval))
				{
					set_field_value('groupingsets','gs_group4','', rowno - 1);
					//set_field_value('groupingsets','gs_expression4','', rowno - 1);
				}
				else
				{
					btype = checkColumnValue(colval , 4 , rowno-1);
					if(btype == false)
					{
						alert('Same Row Do Not Contain Same Column Title');	
						return false;
					}
					else
					{
						btype = checkIsColumnNull(4,rowno-1);
						if(btype == true)
						{
							set_field_value('groupingsets','gs_group4','', rowno - 1);
							cellval = '';
							alert('Please Provide Columns In Previous Groups');
						}
					}
				}
				
			}
			
			if(colnm == 'gs_tablealiasname5')
			{
				
				if(isBlank(colval))
				{
					set_field_value('groupingsets','gs_group5','', rowno - 1);
					//set_field_value('groupingsets','gs_expression5','', rowno - 1);
				}
				else
				{
					btype = checkColumnValue(colval , 5 , rowno-1);
					if(btype == false)
					{
						alert('Same Row Do Not Contain Same Column Title');	
						return false;
					}
					else
					{
						btype = checkIsColumnNull(5,rowno-1);
						if(btype == true)
						{
							set_field_value('groupingsets','gs_group5','', rowno - 1);
							cellval = '';
							alert('Please Provide Columns In Previous Groups');
						}

					}
				}
				
			}
			
	}
	
	
		
  return status;
}


function setFromToColumn(colval)
{
	
	if(colval=='=')
	{
		setPropertyValue('datafiltermap','dfm_valuefrom','column_type','ed');
		setPropertyValue('datafiltermap','dfm_valueto','column_type','ro');
	}
	if(colval=='LIKE')
	{
		setPropertyValue('datafiltermap','dfm_valuefrom','column_type','ed');
		setPropertyValue('datafiltermap','dfm_valueto','column_type','ro');
	}
	if(colval=='NOT LIKE')
	{
		setPropertyValue('datafiltermap','dfm_valuefrom','column_type','ed');
		setPropertyValue('datafiltermap','dfm_valueto','column_type','ro');
	}
	if(colval=='!=')
	{
		setPropertyValue('datafiltermap','dfm_valuefrom','column_type','ed');
		setPropertyValue('datafiltermap','dfm_valueto','column_type','ro');
	}
	if(colval=='<')
	{
		setPropertyValue('datafiltermap','dfm_valuefrom','column_type','ed');
		setPropertyValue('datafiltermap','dfm_valueto','column_type','ro');
	}
	if(colval=='<=')
	{
		setPropertyValue('datafiltermap','dfm_valuefrom','column_type','ed');
		setPropertyValue('datafiltermap','dfm_valueto','column_type','ro');
	}
	if(colval=='>')
	{
		setPropertyValue('datafiltermap','dfm_valuefrom','column_type','ed');
		setPropertyValue('datafiltermap','dfm_valueto','column_type','ro');
	}
	if(colval=='>=')
	{
		setPropertyValue('datafiltermap','dfm_valuefrom','column_type','ed');
		setPropertyValue('datafiltermap','dfm_valueto','column_type','ro');
	}
	if(colval=='BETWEEN')
	{   
		setPropertyValue('datafiltermap','dfm_valuefrom','column_type','ed');
		//setPropertyValue('datafiltermap','dfm_valueto','required','y');
		setPropertyValue('datafiltermap','dfm_valueto','column_type','ed');
	}
	if(colval=='NOT BETWEEN')
	{   
		setPropertyValue('datafiltermap','dfm_valuefrom','column_type','ed');
		//setPropertyValue('datafiltermap','dfm_valueto','required','y');
		setPropertyValue('datafiltermap','dfm_valueto','column_type','ed');
	}
	if(colval=='IS NOT NULL')
	{
		setPropertyValue('datafiltermap','dfm_valuefrom','column_type','ro');
		setPropertyValue('datafiltermap','dfm_valueto','column_type','ro');
	}
	if(colval=='IS NULL')
	{
		setPropertyValue('datafiltermap','dfm_valuefrom','column_type','ro');
		setPropertyValue('datafiltermap','dfm_valueto','column_type','ro');
	}
	if(colval=='IN')
	{
		setPropertyValue('datafiltermap','dfm_valuefrom','column_type','ed');
		setPropertyValue('datafiltermap','dfm_valueto','column_type','ro');
	}
	if(colval=='NOT IN')
	{
		setPropertyValue('datafiltermap','dfm_valuefrom','column_type','ed');
		setPropertyValue('datafiltermap','dfm_valueto','column_type','ro');
	}	
	
}


function chkIsDate(colval , colname)
{
	  /*var qry = "select to_date('"+colval+"','dd/mm/yyyy') from dual";
	
	  newExecuteQuery("defrepqrymaptlr",colname,"jsplib/exeLoadData.jsp","n","MAN",'detail',qry);
	 // alert(getExp);
	  if(!isBlank(getExp))
	  {
		 alert(getExp);
	  }
	  else
	  {
		  alert("Query Generated Successfully!");
	  }*/
	  
	  
	
	  
	  
	
}


function setFieldLevelQuery1(colname,colval , rownm , joinval)
{
	var tblstrng='';
	var rowval='';
	for(var i=0;i<repqry_tbljoincondObj.getRowsNum() - 1;i++)
	{
		tbnm   = get_field_value('repqry_tbljoincond','tqid',i);
		if(tbnm!="")
		{  
			tblstrng=tblstrng+"'"+tbnm+"',";
		}
	}
	
	tblstrng = tblstrng.substring(0,(Number(tblstrng.length)-1));
	
	
	//alert(tblstrng);
	var qry = "select table_code ,"+ 
			" ((select  qrybddef_tablename  from qurybuilddefhdr where qrybddef_tablecode IN ("+tblstrng+") and qrybddef_tablecode = table_code)||'.'||column_name) title,"+
			" ((select qrybddef_aliastablename from qurybuilddefhdr where qrybddef_tablecode IN ("+tblstrng+") and qrybddef_tablecode = table_code) ||'.'||column_code) alias"+
			" from qurybuilddeftlr where"+
			" ((select  qrybddef_tablename  from qurybuilddefhdr where qrybddef_tablecode IN ("+tblstrng+") and qrybddef_tablecode = table_code)||'.'||column_name)"+
			" = '"+colval+"'";
	//alert(qry);	
	
	newExecuteQuery("repqry_tbljoincond",colname,"jsplib/exeLoadData.jsp","n","MAN",'detail', qry);
//	alert(getResultData);
	var data = getResultData;

	if(isBlank(data))
			return false;
	else
	{
		rowval = data.split('~');
		//tablecode,tblcolumn1,tblcolumn_abvtblnm1
		alert(rownm);
		set_field_value('repqry_tbljoincond','tablecode',rowval[0],0);
		//set_field_value('repqry_tbljoincond',joinval,rowval[2],rownm);
		//set_field_value('repqry_tbljoincond',colnm,rowval[1],rownm);
		//alert(getResultRowData);
	
		
	}
	
return true//setPropertyValue('repqry_tbljoincond',colname,'fieldquery',qry);		
	//setPropertyValue('repqry_tbljoincond',colname,'fieldquery_map','tablecode,tblcolumn2,tblcolumn_abvtblnm2');
	
}


function checkIsColumnNull(grpcolmn , rwno)
{
	var colvalue='';
	var flg =0;
	//alert(grpcolmn+" "+rwno);
	for(var i=1;i<grpcolmn;i++)
	{
		colvalue = get_field_value('groupingsets','gs_tablealiasname'+i,rwno);
	//	alert(colvalue);
		if(isBlank(colvalue))
		{
			flg = 1;
			break;
	
		}
		
	}
	
	
	if(flg == 1)
	return true;
	
		
return false;
	
	
}


function setExpression(colstr , grpcolmn , rowno)
{
	//alert(grpcolmn);
	
	var aliasval = get_field_value('groupingsets',grpcolmn,rowno-1);
	
	var qrystr = "select get_fieldtype('"+aliasval+"') from dual";
	newExecuteQuery("groupingsets",'',"jsplib/exeLoadData.jsp","n","MAN",'detail',qrystr);
	var datatype = getResultData;
	//alert(aliasval+" "+datatype);
	
	var comboValStr="";
	if(datatype == 'C')
	{
		comboValStr='N~None#L~Lower#U~Upper';
	}
	else if(datatype == 'D')
	{
		comboValStr= 'N~None#D~Date#DOW~Day Of Week#M~Month#Y~Year';
	}
	else if(datatype == 'N')
	{
		comboValStr='N~None#3~R0.001#2~R0.01#1~0.1#-1~1#-2~10#-3~100';
	}
	var tableName='groupingsets';
	var divObject=getGridObject(tableName).getCombo(getFieldNo(tableName,colstr)); 
	divObject.clear();
	setPopulateInCombo_Static('groupingsets',colstr,comboValStr);
	
	//alert(getPropertyValue('groupingsets',colstr,'combo_value_prompts'));
	
}


function checkColumnValue(colvalue , colmno , rwno)
{
	
	var colval='';
	var flg = 0;
//	alert(no)
	for(var i=1;i<=5;i++)
	{
		if(i != colmno)
		{
			colval = get_field_value('groupingsets','gs_tablealiasname'+i , rwno);
			
			if(!isBlank(colval))
			{
				if(colval == colvalue)
				{
					flg = 1;
					break;	
				}
			}
		}
		
	}
	
	if(flg == 1)
		return false;
	
	return true;	
}


/*function checkIsExpressionNull(rwno)
{
	//var i=0;
	var flg=0;
	var grpval='',expval='';
	
	for(var i=1;i<=5;i++)
	{
		
		grpval = get_field_value('groupingsets','gs_tablealiasname'+i,rwno);
		
		if(isBlank(grpval))
		{
			expval = get_field_value('groupingsets','gs_expression'+i,rwno);
			if(isBlank(expval))
			flg = 1;
		}
	}
	
	if(flg == 1)
	return true
	
return false;	
	
}*/



function checkColumnType(rno , colvalue)
{
	
	var ftype = get_field_value('defrepqrymaptlr','drqm_fieldtype',rno-1);
	var alval = get_field_value('defrepqrymaptlr','drqm_cealiascode',rno-1);
	//var alval = get_field_value('defrepqrymaptlr','drqm_fieldalias',rno-1);
	var cqry = '',dtype='';
	if(ftype == 'DC')
	{
		cqry = "select 	get_fieldtype('"+alval+"') from dual";
		newExecuteQuery("defrepqrymaptlr",'',"jsplib/exeLoadData.jsp","n","MAN",'detail',cqry);
			dtype = getResultData;
		if(dtype == 'C' || dtype == 'D')
		{
			if(colvalue == 'A' || colvalue == 'S')
			{
				alert('If Column Type Is VARCHAR Or DATE , Then You Can Not Select Sum Or Average Function');
				cellval = 'N';
			}
		}
		
	}
	
}



function doOnExtraCellFocus(gridobj,rowId,cellInd,curE,cellval)
{
	
var bltype;	
	/*	if(curE == 'gs_expression1')
		{
			setExpression('gs_expression1' , 'gs_group1' , Number(rowId));
		}
		if(curE == 'gs_expression2')
		{
			setExpression('gs_expression2' , 'gs_group2' , Number(rowId));
		}
		if(curE == 'gs_expression3')
		{
			setExpression('gs_expression3' , 'gs_group3' , Number(rowId));
		}
		if(curE == 'gs_expression4')
		{
			setExpression('gs_expression4' , 'gs_group4' , Number(rowId));
		}
		if(curE == 'gs_expression5')
		{
			setExpression('gs_expression5' , 'gs_Group5' ,	Number(rowId));
		}*/
		
		/*if(curE == 'gs_group1')
		{
			bltype = checkIsExpressionNull(Number(rowId)-1);	
			if(bltype == true)
			{
				alert('Please Provide Expression	
			}
		}*/
		
		
		
		var colstr = "tblcolumn_abvtblnm1,tblcolumn_abvtblnm2,tblcolumn_abvtblnm3,tblcolumn_abvtblnm4,tblcolumn_abvtblnm5,";
		
		if(colstr.indexOf(curE+",") >= 0)
		{
			var tblstrng="";
			var tbnm = '',tbtype='',qrystr='';		
			for(var i=0;i<Number(rowId)-1;i++)
			{
				
				tbnm   = get_field_value('repqry_tbljoincond','tqid',i);
				if(tbnm!="")
				{  
					tblstrng=tblstrng+""+tbnm+",";
				}
			}
			
			document.getElementById('tablenamelist').value = ","+tblstrng;
		}
		
		
		
		
		
		
		
	
	
	 
} 
function doOnRowSelected(id)
{
//	alert(document.getElementById('dataEntry'));
   
   //alert("defrepqrymaptlrObj "+defrepqrymaptlrObj);
 //  alert("1"+id+" "+this.getSelectedGridObject());
  /* if(this == defrepqrymaptlrObj)
   {
		var ftype = get_field_value('defrepqrymaptlr','drqm_fieldtype',Number(id)-1);	 
		alert(ftype+" "+id);
		if(ftype == 'DC')
		{
			setPropertyValue('defrepqrymaptlr','drqm_expression','column_type','ro');
			setPropertyValue('defrepqrymaptlr','drqm_cename','column_type','ro');
		}
		if(ftype == 'EP')
		{
			setPropertyValue('defrepqrymaptlr','drqm_expression','column_type','ed');
			setPropertyValue('defrepqrymaptlr','drqm_cename','column_type','ed');
		}
	   
   }*/

	if(document.getElementById('drqmhdr_tabletype').value == 'ST')
	{
		document.getElementById('tablenamelist').value = ','+document.getElementById('drqmhdr_tablecode').value+',';		
	}
	if(document.getElementById('drqmhdr_tabletype').value == 'SQ')
	{
		document.getElementById('tablenamelist').value = ','+document.getElementById('drqmhdr_tablecode').value+',';		
	}
	if(document.getElementById('drqmhdr_tabletype').value == 'MTQ')
	{
		var tblstrng="";
		var tbnm = '',tbtype='',qrystr='';		
		for(var i=0;i<repqry_tbljoincondObj.getRowsNum();i++)
		{
			
			tbnm   = get_field_value('repqry_tbljoincond','tqid',i);
			if(tbnm!="")
			{ 
				tblstrng=tblstrng+""+tbnm+",";
			}
		}
		document.getElementById('tablenamelist').value = ","+tblstrng;
	}

   
   if(this == defrepqrymaptlrObj)
   chkgridselect = 2;
   else if(this == repqry_tbljoincondObj)
   chkgridselect = 1;
   else if(this == getGridObject('datafiltermap'))
   chkgridselect = 3;
   else if(this == getGridObject('groupingsets'))
   chkgridselect = 4;
   else
   chkgridselect = 0;
   
   
   if(this == repqry_tbljoincondObj)
   {
	   var rown = repqry_tbljoincondObj.getSelectedId();
		for(var i =0 ;i<4;i++)
		{
			 tqid1[i] = '';
		}
		if(!isBlank(get_field_value('repqry_tbljoincond','tqid',Number(rown)-1)))
		{
				
			tqid1[0] = get_field_value('repqry_tbljoincond','tblnm',Number(rown)-1);
			tqid1[1] = get_field_value('repqry_tbljoincond','tqid',Number(rown)-1);
			tqid1[2] = get_field_value('repqry_tbljoincond','tblnmtodisplay',Number(rown)-1);
			tqid1[3] = get_field_value('repqry_tbljoincond','aliasname',Number(rown)-1);
		}
				//alert(tqid1[0]+" "+tqid1[1]+" "+tqid1[2]+" "+tqid1[3]);
			//tqid = cellval;
		
   }
   if(this == defrepqrymaptlrObj)
   {
	  var rown = defrepqrymaptlrObj.getSelectedId();
	  fildtyp  = get_field_value('defrepqrymaptlr','drqm_fieldtype',Number(rown)-1);
	  var defid = document.getElementById('drqmhdr_defid').value;
	  
	  setFieldDefinitionProperties(fildtyp , defid);
	  
	  fldid[0] = get_field_value('defrepqrymaptlr','drqm_cealiascode',Number(rown)-1);
	  fldid[1] = get_field_value('defrepqrymaptlr','drqm_fieldalias',Number(rown)-1);
	  fldid[2] = get_field_value('defrepqrymaptlr','drqm_cename',Number(rown)-1);
	 
   }
   if(this == getGridObject('datafiltermap'))
   {
	  var rown =  getGridObject('datafiltermap').getSelectedId();
	  filton = get_field_value('datafiltermap','dfm_filteron',Number(rown)-1);
	  
	  
	  comoper = get_field_value('datafiltermap','dfm_cmpoprtr',Number(rown)-1);
	  var defid = document.getElementById('drqmhdr_defid').value;
	 
	  setDataFilterProperties(filton , defid);
	   
   }
   
   
   
   
   
   
   
   
   
   //var rown = id.getSelectedId();
   doOnRowSelected_V1(this);
}

function setFieldDefinitionProperties(colval  , defid)
{
	if(!isBlank(colval))
	{
	    if(colval == 'DC')
		{
			//alert("1"+" "+tabletype);
			//alert(getColumnNo(repqry_tbljoincondObj,"tblqryid"));
			var tablenames = document.getElementById('tablenamelist').value;
			var dfid = document.getElementById('drqmhdr_defid').value;
			setPropertyValue('defrepqrymaptlr', 'drqm_expression','column_type','ro');
			setPropertyValue('defrepqrymaptlr', 'drqm_fieldalias','column_type','ed');
			setPropertyValue('defrepqrymaptlr', 'drqm_fieldalias','fieldquery',"select table_code,column_code,aliastablename||'.'||column_code,column_alias,column_name from qurybuilddeftlr "+
"where column_name is not null and column_alias =  %drqm_fieldalias and instr('"+tablenames+"', ','||table_code||',')!=0 ");
			setPropertyValue('defrepqrymaptlr' , 'drqm_fieldalias','fieldquery_map','drqm_tablecode,drqm_colomncode,drqm_cealiascode,drqm_fieldalias,drqm_cename');
			setPropertyValue('defrepqrymaptlr' , 'drqm_cename','required','y');
			setPropertyValue('defrepqrymaptlr' , 'drqm_expression','required','n');
			setPropertyValue('defrepqrymaptlr' , 'drqm_fieldalias','required','y');
			setPropertyValue('defrepqrymaptlr' , 'drqm_fieldalias','isa_code_field','n');
			setTableQueryFields();
			setPropertyValue('defrepqrymaptlr' , 'drqm_fieldalias','lovname','LRB_LOV~tablenamelist');
			setPropertyValue('defrepqrymaptlr' , 'drqm_fieldalias','lovqry','dobtabcol');
			setPropertyValue('defrepqrymaptlr' , 'drqm_fieldalias','column_mapping','drqm_tablecode,drqm_colomncode,drqm_cealiascode,drqm_fieldalias,drqm_cename');
		}
		if(colval != 'DC')
		{
			setPropertyValue('defrepqrymaptlr' , 'drqm_expression','column_type','ed');
			setPropertyValue('defrepqrymaptlr' , 'drqm_fieldalias','column_type','ed');
			setPropertyValue('defrepqrymaptlr' , 'drqm_cename','column_type','ed');
			setPropertyValue('defrepqrymaptlr' , 'drqm_fieldalias','fieldquery','`');
			setPropertyValue('defrepqrymaptlr' , 'drqm_fieldalias','fieldquery_map','`');
			setPropertyValue('defrepqrymaptlr' , 'drqm_cename','required','y');
			setPropertyValue('defrepqrymaptlr' , 'drqm_expression','required','y');
			setPropertyValue('defrepqrymaptlr' , 'drqm_fieldalias','required','n');
			setPropertyValue('defrepqrymaptlr' , 'drqm_fieldalias','isa_code_field','y');
			setPropertyValue('defrepqrymaptlr' , 'drqm_fieldalias','lovname','`');
			setPropertyValue('defrepqrymaptlr' , 'drqm_fieldalias','lovqry','`');
			setPropertyValue('defrepqrymaptlr' , 'drqm_fieldalias','column_mapping','`');
		}
	
	}
}

function setDataFilterProperties(fon , defid)
{
	
	    if(fon == 'EP')
		{
			setPropertyValue('datafiltermap' , 'dfm_expression','column_type','ed');
			setPropertyValue('datafiltermap' , 'dfm_aliascode','column_type','ed');
			setPropertyValue('datafiltermap' , 'dfm_title','column_type','ed');
			setPropertyValue('datafiltermap' , 'dfm_expression','required','y');
			setPropertyValue('datafiltermap' , 'dfm_aliascode','required','y');
			setPropertyValue('datafiltermap' , 'dfm_title','required','y');
			setPropertyValue('datafiltermap' , 'dfm_aliascode','isa_code_field','y');
			setPropertyValue('datafiltermap' , 'dfm_aliascode','fieldquery','`');
			setPropertyValue('datafiltermap' , 'dfm_aliascode','fieldquery_map','`');
			setPropertyValue('datafiltermap' , 'dfm_aliascode','lovname','`');
			setPropertyValue('datafiltermap' , 'dfm_aliascode','lovqry','`');
			setPropertyValue('datafiltermap' , 'dfm_aliascode','column_mapping','`');
		}
		if(fon == 'DC')
		{
			var tablenames = document.getElementById('tablenamelist').value;
			var dfid = document.getElementById('drqmhdr_defid').value;
			setPropertyValue('datafiltermap' , 'dfm_expression','column_type','ro');
			setPropertyValue('datafiltermap' , 'dfm_aliascode','column_type','ed');
			setPropertyValue('datafiltermap' , 'dfm_expression','required','n');
			setPropertyValue('datafiltermap' , 'dfm_aliascode','required','y');
			setPropertyValue('datafiltermap' , 'dfm_title','required','y');
			setPropertyValue('datafiltermap' , 'dfm_aliascode','isa_code_field','n');
			setPropertyValue('datafiltermap' , 'dfm_aliascode','fieldquery',"select table_code,column_code , aliastablename||'.'||column_code ,column_alias, column_name from qurybuilddeftlr "+
"where column_name is not null and column_alias =  %dfm_aliascode and instr('"+tablenames+"', ','||table_code||',')!=0 ");
			setPropertyValue('datafiltermap' , 'dfm_aliascode','fieldquery_map','dfm_tablecode,dfm_columncode,dfm_aliasname,dfm_aliascode,dfm_title');
			setTableQueryFields();
			setPropertyValue('datafiltermap' , 'dfm_aliascode','lovname','LRB_LOV~tablenamelist');
			setPropertyValue('datafiltermap' , 'dfm_aliascode','lovqry','dobtabfilcol');
			setPropertyValue('datafiltermap' , 'dfm_aliascode','column_mapping','dfm_tablecode,dfm_columncode,dfm_aliasname,dfm_aliascode,dfm_title');
		}
		if(fon == 'A')
		{
			setPropertyValue('datafiltermap' , 'dfm_expression','column_type','ro');
			setPropertyValue('datafiltermap' , 'dfm_aliascode','column_type','ed');
			setPropertyValue('datafiltermap' , 'dfm_expression','required','n');
			setPropertyValue('datafiltermap' , 'dfm_aliascode','required','y');
			setPropertyValue('datafiltermap' , 'dfm_title','required','y');
			setPropertyValue('datafiltermap' , 'dfm_aliascode','isa_code_field','n');
			document.getElementById('tablenamelist').value = document.getElementById('drqmhdr_defid').value;
			setPropertyValue('datafiltermap' , 'dfm_aliascode','fieldquery',"select drqm_tablecode,drqm_colomncode,drqm_expression,drqm_cealiascode,drqm_fieldalias,drqm_cename from defrepqrymaptlr"+
	" where drqm_fieldalias= %dfm_aliascode and drqm_defid=%dfm_defid and drqm_select = 'Y' and drqm_fieldtype !='DC'");
			setPropertyValue('datafiltermap' , 'dfm_aliascode','fieldquery_map','dfm_tablecode,dfm_columncode,dfm_expression,dfm_aliasname,dfm_aliascode,dfm_title');
			setPropertyValue('datafiltermap' , 'dfm_aliascode','lovname','LRB_LOV~tablenamelist');
			setPropertyValue('datafiltermap' , 'dfm_aliascode','lovqry','expressiondata');
			setPropertyValue('datafiltermap' , 'dfm_aliascode','column_mapping','dfm_tablecode,dfm_columncode,dfm_expression,dfm_aliasname,dfm_aliascode,dfm_title');
		}
		if(fon == 'AG')
		{
			setPropertyValue('datafiltermap' , 'dfm_expression','column_type','ro');
			setPropertyValue('datafiltermap' , 'dfm_aliascode','column_type','ed');
			setPropertyValue('datafiltermap' , 'dfm_title','column_type','ed');
			setPropertyValue('datafiltermap' , 'dfm_expression','required','n');
			setPropertyValue('datafiltermap' , 'dfm_aliascode','required','y');
			setPropertyValue('datafiltermap' , 'dfm_title','required','y');
			setPropertyValue('datafiltermap' , 'dfm_aliascode','isa_code_field','n');
			setPropertyValue('datafiltermap' , 'dfm_aliascode','fieldquery','`');
			setPropertyValue('datafiltermap' , 'dfm_aliascode','fieldquery_map','`');
			var aggquery = "select  get_aggrquery('"+defid+"') from dual";
			newExecuteQuery("datafiltermap",'',"jsplib/exeLoadData.jsp","n","MAN",'detail',aggquery);
			document.getElementById('tablenamelist').value = getResultData;
			setPropertyValue('datafiltermap' , 'dfm_aliascode','lovname','LRB_LOV~tablenamelist');
			setPropertyValue('datafiltermap' , 'dfm_aliascode','lovqry','aggregatedata');
			setPropertyValue('datafiltermap' , 'dfm_aliascode','column_mapping','dfm_aliascode');
		}
}

function myKeyListener(ev,sad)
{
	//alert(ev+" "+sad+" "+"keylistener");
	
	  return;
}


var colstr1='' ,colstr2='';
//var map=['' , ''];
//var k=0;




function extraMyKeyListener(fieldObjectId,key)
{
	//code for save and resume f10 key
	if(key == 'F10')
	{
		sresflg = 0;
		if(usertype == 'S' && loginusertype != 'S')
			saveAndResume();
	}
	else  if(dlkflg != 1)
	{
	
		colstr1 ="tblcolumn_joincolumn1,tblcolumn_joincolumn2,tblcolumn_joincolumn3,tblcolumn_joincolumn4,tblcolumn_joincolumn5,tblcolumn_abvtblnm1,tblcolumn_abvtblnm2,tblcolumn_abvtblnm3,"+
		"tblcolumn_abvtblnm4,tblcolumn_abvtblnm5,";
		
		colstr2 = "gs_tablealiasname1,gs_tablealiasname2,gs_tablealiasname3,gs_tablealiasname4,gs_tablealiasname5,";
		
			//alert(fieldObjectId);
			//alert(colstr.indexOf(fieldObjectId+","));
			if(colstr1.indexOf(fieldObjectId+",") >= 0)
			{
				//alert("in");
				gridentflg=1;
				//fieldObjectId="tblcolumn_joincolumn1";
				glb_lov='y';
				lov_grid_obj = getGridObject('repqry_tbljoincond');
				show_grid_lov(lov_grid_obj);
			}
			if(colstr2.indexOf(fieldObjectId+",") >= 0)
			{
				//alert("in");
				gridentflg=1;
				//fieldObjectId="tblcolumn_joincolumn1";
				glb_lov='y';
				lov_grid_obj = getGridObject('groupingsets');
				show_grid_lov(lov_grid_obj);
			}
	}
	
	  return key;
}
function extraReadLov(tbnm,fldnm,key)
{
	//alert("!"+key+dlkflg);
	
	    keyStr="F9,TAB,DEL,BACK,";
		if(!isBlank(key) && keyStr.indexOf(key+",")==-1)
		{
			lov_grid_obj = getGridObject(tbnm);
			gridentflg=1;	
			key = "F9";
//alert(key+"..............."+lov_grid_obj);
			glob_row=lov_grid_obj.getSelectedId();
		}

return key;

	
}


function save_fun()
{   

	svflag = 1;
   /* var qr="select count(*) from defrepqrymaphdr where drqmhdr_defid='"+document.getElementById('drqmhdr_defid').value+"'";
	newExecuteQuery("defrepqrymaphdr","","jsplib/exeLoadData.jsp","n","MAN",'master',qr);
	//alert(getResultData);
	var f=Number(getResultData);
	if(Number(f)>0)
	{
		exeQryFlag=1;
	}
	else
	{
		exeQryFlag=0;
	}*/
	
	document.getElementById('drqmhdr_savestatus').value = 'S';
	document.getElementById('drqmhdr_savestatusd').value = 'Saved';
	
	
	//set properties to field definition grid
	setPropertyValue('defrepqrymaptlr','drqm_expression','required','n');
	//setPropertyValue('defrepqrymaptlr','drqm_cealiascode','required','n');
	setPropertyValue('defrepqrymaptlr','drqm_fieldalias','required','n');
	setPropertyValue('defrepqrymaptlr','drqm_cename','required','n');
	setPropertyValue('defrepqrymaptlr','drqm_expression','format_mask','`');
	setPropertyValue('defrepqrymaptlr','drqm_expression','datatype','varchar2');	
	//setPropertyValue('defrepqrymaptlr','drqm_cealiascode','required_in_table','n');	
	setPropertyValue('defrepqrymaptlr','drqm_fieldalias','required_in_table','n');	
	
	//setproperties to filter definition grid
	setPropertyValue('datafiltermap','dfm_expression','required','n');
	setPropertyValue('datafiltermap','dfm_aliascode','required','n');
	setPropertyValue('datafiltermap','dfm_title','required','n');
	setPropertyValue('datafiltermap','dfm_valueto','format_mask','`');
	setPropertyValue('datafiltermap','dfm_valuefrom','format_mask','`');
	setPropertyValue('datafiltermap','dfm_valueto','datatype','varchar2');
	setPropertyValue('datafiltermap','dfm_valuefrom','datatype','varchar2');
	setPropertyValue('datafiltermap','dfm_expression','required_in_table','n');
	setPropertyValue('datafiltermap','dfm_aliascode','required_in_table','n');
	
//	storeValuesOfFieldGrid();
//	storeValuesOfFilterGrid();
	//setPropertyValue('defrepqrymaptlr','drqm_cename','required','n');
	//setPropertyValue('datafiltermap','dfm_title','required','n');
	
	
	if(document.getElementById('drqmhdr_tabletype').value == 'MTQ')
	{
		setPropertyValue('defrepqrymaphdr','drqmhdr_tablecode','required','n');
		set_field_value('repqry_tbljoincond','tblcolumn1','',0);
		set_field_value('repqry_tbljoincond','tblcolumn2','',0);
		set_field_value('repqry_tbljoincond','tblcolumn3','',0);
		set_field_value('repqry_tbljoincond','tblcolumn4','',0);
		set_field_value('repqry_tbljoincond','tblcolumn5','',0);
	}
	
	
	var status = doOnSave();
	//alert(status);
	//afterMySave();
}





/*function afterExecuteQuery(tableName)
 {   if(exeQryFlag==1)
	document.getElementById('showdata').style.display='none';


}*/


function beforeSaveResume()
{
	
	//alert("1");
	setaliasname = document.getElementById('drqmhdr_aliasname').value;
	
	var qid = document.getElementById('drqmhdr_defid').value;
	//alert(setaliasname+" "+qid);
	if(isBlank(qid))
	{
		alert('Query Id Must Be Required');
		return false;
	}
	if(isBlank(setaliasname))
	{
		alert('Alias Name Must Be Required');
		return false;		
	}
	else
	{
		//storeValuesOfFieldGrid();
		//storeValuesOfFilterGrid();
		setPropertyValue('defrepqrymaptlr','drqm_expression','format_mask','`');
		setPropertyValue('defrepqrymaptlr','drqm_expression','datatype','varchar2');
		setPropertyValue('datafiltermap','dfm_valueto','format_mask','`');
		setPropertyValue('datafiltermap','dfm_valuefrom','format_mask','`');
		setPropertyValue('datafiltermap','dfm_valueto','datatype','varchar2');
		setPropertyValue('datafiltermap','dfm_valuefrom','datatype','varchar2');
		var extr = document.getElementById('drqmhdr_extracond').value;
		//alert(extr.length+" "+isBlank(extr));
		
		//if(!)
		//document.getElementById('drqmhdr_extracond').value = trim(document.getElementById('drqmhdr_extracond').value);
		//alert(trim(document.getElementById('drqmhdr_extracond').value));
		
		var chr = document.getElementById('drqmhdr_extracond').value;
		var count = 0,totlen = chr.length;
		//alert(chr.length);
		for(var j=0;j<chr.length;j++)
		{
			if(chr.charCodeAt(j) == 9)
			count = count + 1;
			else if(chr.charCodeAt(j) == 10)
			count = count + 1;
			else if(chr.charCodeAt(j) == 13)
			count = count + 1;
			else if(chr.charCodeAt(j) == 32)
			count = count + 1;
		//alert(chr.charCodeAt(j));	
		}
		
		if(count == totlen)
		{
			document.getElementById('drqmhdr_extracond').value = "";	
		}
		else
		{
			document.getElementById('drqmhdr_extracond').value = trim(document.getElementById('drqmhdr_extracond').value);
		}
		
	//	chr = document.getElementById('drqmhdr_extracond').value;
		//alert(chr.length);
		
		
		
		set_field_value('repqry_tbljoincond','tblcolumn1','',0);
		set_field_value('repqry_tbljoincond','tblcolumn2','',0);
		set_field_value('repqry_tbljoincond','tblcolumn3','',0);
		set_field_value('repqry_tbljoincond','tblcolumn4','',0);
		set_field_value('repqry_tbljoincond','tblcolumn5','',0);
		
		
		
		
		document.getElementById('drqmhdr_savestatus').value = 'SR';
		document.getElementById('drqmhdr_savestatusd').value = 'Save And Resumed';
		//document.getElementById('Delete_Entry').style.display = '';
		
		//document.getElementById('sarshow').style.display = '';
		
		return true;
	}
	
	
	
}


function storeValuesOfFieldGrid()
{
	var ftype='';
	var cnt=0;
	for(var i=0;i<defrepqrymaptlrObj.getRowsNum();i++)
	{
		ftype = get_field_value('defrepqrymaptlr','drqm_fieldtype',i);
		
		//store[i] = get_field_value('defrepqrymaptlr','drqm_cename',i);
		if(ftype == 'DC')
		{
			storeField[cnt] = get_field_value('defrepqrymaptlr','drqm_cename',i);
			cnt++;
			set_field_value('defrepqrymaptlr','drqm_cename','',i);
		}
		//alert(get_field_value('defrepqrymaptlr','drqm_cename',i));
	}
		
}

function storeValuesOfFilterGrid()
{
	
	var fltype='';
	var cnt=0;
	var datafiltermapObj = getGridObject('datafiltermap');
	
	for(var i=0;i<datafiltermapObj.getRowsNum();i++)
	{
		fltype = get_field_value('datafiltermap','dfm_filteron',i);
		
		//store[i] = get_field_value('defrepqrymaptlr','drqm_cename',i);
		if(fltype == 'DC')
		{
			storeFilter[cnt] = get_field_value('datafiltermap','dfm_title',i);
			cnt++;
			set_field_value('datafiltermap','dfm_title','',i);
		}
		//alert(get_field_value('defrepqrymaptlr','drqm_cename',i));
	}
	
}

function afterSaveAndResume(saveflag)
{
	var ftype='';
	var fltype='';
	var cnt=0;
	//alert("!");
	
	if(saveflag == true)
	{
		document.getElementById('drqmhdr_savestatus').value = 'SR';
		document.getElementById('drqmhdr_savestatusd').value = 'Save And Resumed';
		
		if(sresflg == 0)
		{
			document.getElementById('Delete_Entry').style.display = '';
			document.getElementById('sarshow').style.display = '';
			stopevent = setInterval("clearDisplay()",5000);
		}
		sresflg = 0;
		//alert(document.getElementById('Delete_Entry').style.display);
		
	}
	else
	{
		document.getElementById('sarshow').innerHTML = 'Save And Resume Not Done';
		document.getElementById('sarshow').style.display = '';
	}
	
	
	/*for(var i=0;i<defrepqrymaptlrObj.getRowsNum();i++)
	{
		ftype = get_field_value('defrepqrymaptlr','drqm_fieldtype',i);
		
		if(ftype == 'DC')
		{
			set_field_value('defrepqrymaptlr','drqm_cename',storeField[cnt],i);
			cnt++;
		}

	}
	
	var datafiltermapObj = getGridObject('datafiltermap');
	cnt=0;
	
	for(var i=0;i< datafiltermapObj.getRowsNum();i++)
	{
		fltype = get_field_value('datafiltermap','dfm_filteron',i);
		
		if(fltype == 'DC')
		{
			set_field_value('datafiltermap','dfm_title',storeFilter[cnt],i);
			cnt++;
		}

	}*/
	
}


function clearDisplay()
{
	document.getElementById('sarshow').style.display = 'none';
	clearInterval(stopevent);
}



 
function onTabInt()
{
	//alert("!");
	//data_tabbar.setOnSelectHandler(tabSelect);
}
function tabSelect(clickTab,exitTab)
{
		return true;
}
 function showvalue()
{
//	data_tabbar.setOnSelectHandler(tabSelect);
//alert("fdg");

		var type = document.getElementById('drqmhdr_tabletype').value;
		var fieldtype='';
		var flag=0 , chkzero=0;
		//defrepqrymaptlrObj
		for(var i=0;i<defrepqrymaptlrObj.getRowsNum();i++)
		{
			fieldtype = get_field_value('defrepqrymaptlr','drqm_fieldtype',i);
			//alert(fieldtype);
			if(fieldtype == 'DC')
			{
				flag = 1;
			}
			if(fieldtype == 'EP')
			{
				chkzero = 1;	
			}
		}
		
		if(flag == 0)
		{
			
			if(type == 'MTQ')
			{
				//alert(type);
				var tblstrng="";
				
				for(var i=0;i<repqry_tbljoincondObj.getRowsNum();i++)
				{
					var tbnm=get_field_value('repqry_tbljoincond','tqid',i);
					//alert(tbnm);
					if(tbnm!="")
					{  //alert(t);
					
						tblstrng=tblstrng+"'"+tbnm+"',";
					
					}
				}
				// alert(tblstrng);
				
				var lengthoff=Number(tblstrng.length);
				stm= tblstrng.substring(0, lengthoff-1);
				//alert(stm);
				
				
				//dummyInsDel();
				//setZeroValue('defrepqrymaptlr');   
				
				/*var t="select ''dfm_defid,table_code dfm_tablecode,column_code dfm_columncode,'DC' dfm_filteron,''dfm_expression,column_alias drqm_alaiscode,column_name column_name,''dfm_cmpoprtr,''dfm_valuefrom,''dfm_valueto from qurybuilddeftlr where column_name is not null and table_code in("+stm+") and column_cond='Y'  order by 1";
				newExecuteQuery("datafiltermap",'nill',"jsplib/exeLoadData.jsp","n","MAN",'detail',t);
				dummyInsDel();
				setZeroValue('datafiltermap');	*/
				
				
				//alert("Processing Completed!");
			
			}
			else
			{
				stm=document.getElementById('drqmhdr_tablecode').value;
				stm = "'"+stm+"'";
				//alert(stm);
				//alert(tbnm);
				/*var user="select sch_varvalue from configurations_prm_gen where sch_varname='USER_NAME'";
				dummyInsDel();
				//alert(user);
				newExecuteQuery("defrepqrymaphdr",'',"jsplib/exeLoadData.jsp","n","MAN",'master',user);
				
				
				var n="select ''drqm_defid,table_code drqm_tablecode,column_code drqm_colomncode,'DC' drqm_fieldtype,''drqm_expression,((select qrybddef_aliastablename from qurybuilddefhdr where qrybddef_tablecode=table_code)||'.'||column_alias) drqm_alaiscode ,((select qrybddef_tablename  from qurybuilddefhdr where qrybddef_tablecode=table_code)||'.'||column_name) column_name ,''drqm_select,''drqm_dispseq,''drqm_sortby,''drqm_sortorder,''drqm_width,''drqm_align,''drqm_summary1,''drqm_summary2,  ''drqm_summary3 ,''drqm_countby,''drqm_sumof,''drqm_avgof from qurybuilddeftlr where column_name is not null and table_code='"+tbnm+"' order by 1";
				//alert(n);
				newExecuteQuery("defrepqrymaptlr",'drqm_fieldtype',"jsplib/exeLoadData.jsp","n","MAN",'detail',n);
				var rowValue= getResultRowData;
				var rowarray = rowValue.split("#");
				//alert(rowarray);
				for(var i=1;i<rowarray.length-1;i++)
				{
					rowvalueStr = rowarray[i].replace(/~/g,",");
					//alert(rowvalueStr);
					addOneRow(defrepqrymaptlrObj,rowvalueStr);
				}*/
				
				
				//dummyInsDel();
				//setZeroValue('defrepqrymaptlr');
				
				
				/*var t="select ''dfm_defid,table_code dfm_tablecode,column_code dfm_columncode,'DC' dfm_filteron,''dfm_expression,column_alias drqm_alaiscode,column_name column_name ,''dfm_cmpoprtr,''dfm_valuefrom,''dfm_valueto from qurybuilddeftlr where column_name is not null and table_code='"+tbnm+"' and column_cond='Y'  order by 1";
				newExecuteQuery("datafiltermap",'nill',"jsplib/exeLoadData.jsp","n","MAN",'detail',t);
				dummyInsDel();
				setZeroValue('datafiltermap');*/
				
				
				//alert("Processing Completed!");
				
			}
			
				var qid = document.getElementById('drqmhdr_defid').value;
				if(qid != '')
				{
					var user="select sch_varvalue from configurations_prm_gen where sch_varname='USER_NAME'";
					dummyInsDel();
					newExecuteQuery("defrepqrymaphdr",'',"jsplib/exeLoadData.jsp","n","MAN",'master',user);
					
					//query for loading all columns in field definition grid
					defrepqrymaptlrObj.clearAll();
					var qurybuilddeftlrQry="select '"+qid+"'drqm_defid,'' drqm_fieldseq,table_code drqm_tablecode,column_code drqm_colomncode,'DC' drqm_fieldtype,''drqm_expression ,((select qrybddef_aliastablename from qurybuilddefhdr where qrybddef_tablecode=table_code)||'.'||column_alias) drqm_alaiscode ,column_alias alias,column_name column_name,'N'drqmalsogrpfld,'N'drqm_alsogrpfld ,''drqm_select,''drqm_dispseq,''drqm_sortorder,''drqm_sortby,''drqm_width,''drqm_align,''drqm_summary1,''drqm_summary2,''drqm_summary3,'"+dt+"' drqm_entdt,'"+uentry+"'drqm_entby from qurybuilddeftlr where column_name is not null and table_code in("+stm+") order by 1";
					//alert(n);
					newExecuteQuery("defrepqrymaptlr",'drqm_fieldtype',"jsplib/exeLoadData.jsp","n","MAN",'detail',qurybuilddeftlrQry);
					
					var rowValue= getResultRowData;
					var rowarray = rowValue.split("#");
					//alert(rowarray);
					var rowid=0;
					for(var i=1;i<rowarray.length-1;i++)
					{
						rowvalueStr = rowarray[i].replace(/~/g,",");
						//alert(rowvalueStr);
						addOneRow(defrepqrymaptlrObj,rowvalueStr);
						
						rowid = defrepqrymaptlrObj.getSelectedId();
						set_field_value('defrepqrymaptlr','drqm_fieldseq',fldseq++,(rowid-1));
						
					}
				}
				else
				{
					alert('Enter Query Id And Then Click On Load All Columns Button');	
				}

		}
		if(flag == 1)
		{
			alert('If The Row Is Added With Field Type Data Column In Field Definition , Then You Can Not Click On Load All Columns Button');	
		}
	//	
}

function showfiterbyqry()
{
	var fltrObj=getGridObject('datafiltermap');
	
	var fltrclnm="";
	var fltropr="";
	var fltrqry="";
	var finalfltrqry="";
	var fltrtblnm="";
	var cnt=0; 	
	for(var i=0;i<fltrObj.getRowsNum();i++)
	{
		var t=get_field_value('datafiltermap','dfm_cmpoprtr',i);
		if(t!="")
		{  //alert(t);
		     fltrtblnm1=get_field_value('datafiltermap','dfm_tablecode',i); 
		     fltrtblnm=get_field_value('datafiltermap','dfm_aliasnm',i); 
		     fltrclnm=get_field_value('datafiltermap','dfm_columncode',i);
		     fltropr=get_field_value('datafiltermap','dfm_cmpoprtr',i);
		     fltrvaluefrm=get_field_value('datafiltermap','dfm_valuefrom',i);
			 
		 var getdatatype="select  data_type from user_tab_columns where table_name = '"+fltrtblnm1+"' and column_name = '"+fltrclnm+"'";
			 
			 newExecuteQuery("datafiltermap",'',"jsplib/exeLoadData.jsp","n","MAN",'detail',getdatatype);
			 var dtp=getResultData;
			 var resultd="";
			 var resultd1="";
				 if(fltropr=='BETWEEN')
						   {
								fltrvalueto=get_field_value('datafiltermap','dfm_valueto',i);
								resultd=fltrvaluefrm;	
								resultd1=fltrvalueto;
								if(resultd1=='')
								{
									alert("Please Enter Both values!");
								}
								  if(dtp=='VARCHAR2')
								   {
							
									resultd="'"+fltrvaluefrm+"'";	
									fltrvalueto="'"+resultd1+"'";
									
								  } 
								   if(cnt==0)
										 {
											  fltrqry=" where "+fltrtblnm+"."+fltrclnm+" "+fltropr+' '+resultd+" and "+fltrvalueto+" and ";
											 cnt=1;
										 }
										 else
										 {
											  fltrqry=""+fltrtblnm+"."+fltrclnm+" "+fltropr+' '+resultd+" and "+fltrvalueto+" and ";
											  
										 }
				    
		          	   }
			   else  if(fltropr=='NOT BETWEEN')
			   {
				    fltrvalueto=get_field_value('datafiltermap','dfm_valueto',i);
					resultd=fltrvaluefrm;	
				    resultd1=fltrvalueto;
					if(resultd1=='')
								{
									alert("Please Enter Both values!");
								}
					  if(dtp=='VARCHAR2')
			           {
			    
	                    resultd="'"+fltrvaluefrm+"'";	
						fltrvalueto="'"+resultd1+"'";
				        
			          } 
					   if(cnt==0)
							 {
								  fltrqry=" where "+fltrtblnm+"."+fltrclnm+" "+fltropr+' '+resultd+" and "+fltrvalueto+" and ";
								 cnt=1;
							 }
							 else
							 {
								  fltrqry=""+fltrtblnm+"."+fltrclnm+" "+fltropr+' '+resultd+" and "+fltrvalueto+" and ";
								  
							 }
				   
				   
				   
			   }
				else if(fltropr=='LESS THAN')
				   {
						fltrvalueto=get_field_value('datafiltermap','dfm_valueto',i);
						resultd=fltrvaluefrm;	
						 if(cnt==0)
							 {
								  fltrqry=" where "+fltrtblnm+"."+fltrclnm+" "+'<'+' '+resultd+" and ";
								  cnt=1;
							 }
							 else
							 {
								  fltrqry=""+fltrtblnm+"."+fltrclnm+" "+'<'+' '+resultd+" and ";
								  
							 }
					   
					   
					   
				   }
			   else if(fltropr=='LESS THAN EQUAL TO')
			   {
				    fltrvalueto=get_field_value('datafiltermap','dfm_valueto',i);
					resultd=fltrvaluefrm;	
				     if(cnt==0)
						 {
							  fltrqry=" where "+fltrtblnm+"."+fltrclnm+" "+'<='+' '+resultd+" and ";
							  cnt=1;
						 }
						 else
						 {
							  fltrqry=""+fltrtblnm+"."+fltrclnm+" "+'<='+' '+resultd+" and ";
							  
						 }
				   
				   
				   
			   }
			    else if(fltropr=='GREATER THAN')
			   {
				    fltrvalueto=get_field_value('datafiltermap','dfm_valueto',i);
					resultd=fltrvaluefrm;	
				     if(cnt==0)
					 {
						  fltrqry=" where "+fltrtblnm+"."+fltrclnm+" "+'>'+' '+resultd+" and ";
						  cnt=1;
					 }
					 else
					 {
						  fltrqry=""+fltrtblnm+"."+fltrclnm+" "+'>'+' '+resultd+" and ";
						  
					 }
				   
				   
				   
			   }
			    else if(fltropr=='GREATER THAN EQUAL TO')
			   {
				    fltrvalueto=get_field_value('datafiltermap','dfm_valueto',i);
					resultd=fltrvaluefrm;	
				     if(cnt==0)
		        	 {
				        fltrqry=" where "+fltrtblnm+"."+fltrclnm+" "+'>='+' '+resultd+" and ";
				         cnt=1;
			          }
						 else
						 {
							  fltrqry=""+fltrtblnm+"."+fltrclnm+" "+'>='+' '+resultd+" and ";
							  
						 }
				  
			   }
				else if(fltropr=='IN')
				{
					resultd=fltrvaluefrm;
					 if(cnt==0)
						 {
							  fltrqry=" where "+fltrtblnm+"."+fltrclnm+" "+fltropr+' '+resultd+" and ";
							  cnt=1;
						 }
						 else
						 {
							  fltrqry=""+fltrtblnm+"."+fltrclnm+" "+fltropr+' '+resultd+" and ";
							  
						 }
					
					
				}
				else if(fltropr=='NOT IN')
				{
					resultd=fltrvaluefrm;
					 if(cnt==0)
						 {
							  fltrqry=" where "+fltrtblnm+"."+fltrclnm+" "+fltropr+' '+resultd+" and ";
							  cnt=1;
						 }
						 else
						 {
							  fltrqry=""+fltrtblnm+"."+fltrclnm+" "+fltropr+' '+resultd+" and ";
							  
						 }
					
					
				}
					else if(fltropr=='IS NOT NULL'||fltropr=='IS NULL')
					{
						 resultd=fltrvaluefrm;
						 if(cnt==0)
							 {
								  fltrqry=" where "+fltrtblnm+"."+fltrclnm+" "+fltropr+' '+resultd+" and ";
								  cnt=1;
							 }
							 else
							 {
								  fltrqry=""+fltrtblnm+"."+fltrclnm+" "+fltropr+' '+resultd+" and ";
								  
							 }
						
					}
					else if(fltropr=='LIKE')
					{
						 resultd="'"+fltrvaluefrm+"'";	
						 if(cnt==0)
							 {
								  fltrqry=" where "+fltrtblnm+"."+fltrclnm+" "+fltropr+' '+resultd+" and ";
								  cnt=1;
							 }
							 else
							 {
								  fltrqry=""+fltrtblnm+"."+fltrclnm+" "+fltropr+' '+resultd+" and ";
								  
							 }
						
					}
					else if(fltropr=='NOT LIKE')
					{
						 resultd="'"+fltrvaluefrm+"'";	
						 if(cnt==0)
							 {
								  fltrqry=" where "+fltrtblnm+"."+fltrclnm+" "+fltropr+' '+resultd+" and ";
								  cnt=1;
							 }
							 else
							 {
								  fltrqry=""+fltrtblnm+"."+fltrclnm+" "+fltropr+' '+resultd+" and ";
								  
							 }
						
					}
	 else
	 {
			 if(dtp=='VARCHAR2')
			 {
			    
	             resultd="'"+fltrvaluefrm+"'";	
				  
			 }
			 else if(dtp=='DATE')
			 {
				 
			     var e="select to_char(to_date('"+fltrvaluefrm+"','dd/mm/yyyy'),'dd/mm/yyyy') from dual";
				 newExecuteQuery("datafiltermap",'',"jsplib/exeLoadData.jsp","n","MAN",'detail',e);
			     var dtfrmt=getResultData;
				 resultd="'"+dtfrmt+"'";
				  
			 }
			 else
			 { 
			 resultd=fltrvaluefrm;
			 
			 }
			 
			 if(cnt==0)
			 {     //alert("0");
				  fltrqry=" where "+fltrtblnm+"."+fltrclnm+" "+fltropr+' '+resultd+" and ";
				  cnt=1;
			 }
			 else
			 {
				// alert("1");
				  fltrqry=""+fltrtblnm+"."+fltrclnm+" "+fltropr+' '+resultd+" and ";
				  
			 }
			 
	 }
			 
			 finalfltrqry=finalfltrqry+fltrqry;
		  // fltrqry=fltrclnm+t+
		}
	 
	}
	//alert(finalfltrqry);
	 var lengthoffinalfltrqry=Number(finalfltrqry.length);
	  showfiterby = finalfltrqry.substring(0, lengthoffinalfltrqry-4);
	// alert(showfiterby);
}

function showseqsortqry()
{
var srObj=getGridObject('defrepqrymaptlr');
var cnt=0;
var sortseq = new Array(40);
var srtclmn="";
var srtby="";
var srtmnstr="";
var cnt1=0;
for(var i=0;i<srObj.getRowsNum();i++)
	{
		var t=get_field_value('defrepqrymaptlr','drqm_sortorder',i);
		 
		if(Number(t))
		{ 
		 sortseq[cnt1]=Number(get_field_value('defrepqrymaptlr','drqm_sortorder',i));
		    cnt1++;
		  
		}
		
	}
 sortseq.sort(function(a, b){return a-b});	
 
  for(var j=0;j<sortseq.length;j++)
	   {
		     for(var i=0;i<srObj.getRowsNum();i++)
	             {
		              var t=get_field_value('defrepqrymaptlr','drqm_sortorder',i);
		                      if(Number(sortseq[j])==Number(t))
		                             { 
			 
			                     var srtalsnm=get_field_value('defrepqrymaptlr','dfm_aliasnm',i);
									srtclmn=get_field_value('defrepqrymaptlr','drqm_colomncode',i);
								    srtby =get_field_value('defrepqrymaptlr','drqm_sortby',i);
										   colomnme=srtalsnm+"."+srtclmn+' '+srtby+',';
										   srtmnstr=srtmnstr+colomnme;
									  
		          
			   
			                         }
		           }
	 
	    }
	  var len=Number(srtmnstr.length);
	  showseqsort ="order by "+srtmnstr.substring(0, len-1);
	 // alert(showseqsort);
}

function showselqry()
{
	var srObj=getGridObject('defrepqrymaptlr');
	var dispseq = new Array(40);
	var clnm="";
	var tablestring="";
	var cmpltstring="";
	var cnt=0;
	
	
for(var i=0;i<srObj.getRowsNum();i++)
	{
		var t=get_field_value('defrepqrymaptlr','drqm_select',i);
  		if(Number(t))
		{ 
			dispseq[cnt]=Number(get_field_value('defrepqrymaptlr','drqm_dispseq',i));	
		    cnt++;	
			 
		}
	}
	//alert(dispseq);
dispseq.sort(function(a, b){return a-b});	
//alert(dispseq);
for(var j=0;j<dispseq.length;j++)
	{
		for(var i=0;i<srObj.getRowsNum();i++)
	     {
		    var t=get_field_value('defrepqrymaptlr','drqm_dispseq',i);
		   if(Number(dispseq[j])==Number(t))
		     {     var alnm="";  
			       var tlnm="";
			       var alistablename=get_field_value('defrepqrymaptlr','drqm_alaiscode',i);
			       clnm=get_field_value('defrepqrymaptlr','drqm_colomncode',i);
		           alnm =alistablename+'.'+clnm;
		           colomnme=alnm+',';
				   
				   /*tlnm=tablename+',';*/
			       cmpltstring=cmpltstring+colomnme;
				   /*if(tablestring.indexOf(tablename)==-1)
				   {
					  // alert("DupCheck");
		            tablestring=tablestring+tlnm;	   
				   }*/
			 }
		 }
	}
	  var len=Number(cmpltstring.length);
      var res = cmpltstring.substring(0, len-1);
	 /* var lentb=Number(tablestring.length);
      var frmtb = tablestring.substring(0, lentb-1);*/
	  fromtablejoinqry();
      selqry=mainquery+res+" "+fromjoinqry;	
		//alert(selqry);
}
function fromtablejoinqry()
{
	var srObj=getGridObject('repqry_tbljoincond');
	
	var jnqry="";
	var mnjnqry="";
	for(var i=0;i<srObj.getRowsNum();i++)
	     {
		    var t=get_field_value('repqry_tbljoincond','tblnm',i);
			 
			 var altblnm=get_field_value('repqry_tbljoincond','aliastablename',i); 
		 
			 
			//alert(t); 
		   if(t!="")
		     {     
			       var joinclnm1=get_field_value('repqry_tbljoincond','joincolumn1',i);  
			       var abvvlnm1=get_field_value('repqry_tbljoincond','tblcolumn1',i);
				   var joinclnm2=get_field_value('repqry_tbljoincond','joincolumn2',i);  
			       var abvvlnm2=get_field_value('repqry_tbljoincond','tblcolumn2',i);
				   var joinclnm3=get_field_value('repqry_tbljoincond','joincolumn3',i);
			       var abvvlnm3=get_field_value('repqry_tbljoincond','tblcolumn3',i);
			       var joinclnm4=get_field_value('repqry_tbljoincond','joincolumn4',i);
			       var abvvlnm4=get_field_value('repqry_tbljoincond','tblcolumn4',i);
				   var joinclnm5=get_field_value('repqry_tbljoincond','joincolumn5',i); 
			       var abvvlnm5=get_field_value('repqry_tbljoincond','tblcolumn5',i);
				   if(i>0)
				   {
					   mnjnqry=mnjnqry+" join " + t +" "+altblnm;
			         if(joinclnm1!=""&&abvvlnm1!="")
					 {
						 
						 jnqry =" on ("+abvvlnm1+"="+joinclnm1+")"; 
				         mnjnqry=mnjnqry+jnqry;		 
					 }
					 if(joinclnm2!=""&&abvvlnm2!="")
					 {
						 jnqry =" and ("+abvvlnm2+"="+joinclnm2+")"; 
				         mnjnqry=mnjnqry+jnqry;		 
					 }
					 if(joinclnm3!=""&&abvvlnm3!="")
					 {
						 jnqry = " and ("+abvvlnm3+"="+joinclnm3+")"; 
				         mnjnqry=mnjnqry+jnqry;
					 }
					 if(joinclnm4!=""&&abvvlnm4!="")
					 {
						 jnqry =" and ("+abvvlnm4+"="+joinclnm4+")"; 
				         mnjnqry=mnjnqry+jnqry;	 
					 }
					 if(joinclnm5!=""&&abvvlnm5!="")
					 {
						 jnqry =" and ("+abvvlnm5+"="+joinclnm5+")"; 
				         mnjnqry=mnjnqry+jnqry;	 
					 }
					 //mnjnqry=mnjnqry+jnqry;
				   }
				   else
				   {
					   mnjnqry=" from "+ t+" "+altblnm;
				   }
				    
			   }
			   
		
		
		}
		//alert(mnjnqry);
	fromjoinqry=mnjnqry;
}
function showqrydata()
{
	var qry_id = document.getElementById("drqmhdr_defid").value;
	sresflg = 1;
	saveAndResume();
	returnValueFlag  = 1;
	var ret_val = window.showModalDialog("../jspservlet/commonDisplay.jsp?qr_id="+qry_id+"&param=Q",null,"dialogHeight:400px;dialogWidth:900px;dialogLeft:100px;dialogTop:100px;scrollbars=yes"); 
}


function exeqrydata()
{
	var qry_id = document.getElementById("drqmhdr_defid").value;
	sresflg = 1;
	saveAndResume();
	returnValueFlag  = 2;
	var ret_val = window.showModalDialog("../jspservlet/commonDisplay.jsp?qr_id="+qry_id+"&param=C",null,	  "dialogHeight:400px;dialogWidth:900px;dialogLeft:100px;dialogTop:100px;scrollbars=yes"); 
}

function returnValue_fun(ret_val, url)
{
	var qry_id 	  = document.getElementById("drqmhdr_defid").value;
	if(returnValueFlag == 1)
	{
		if(!isBlank(ret_val) && ret_val != 'undefined')
		{
			var dt = ret_val.split('~');
			document.getElementById('drqmhdr_querystatus').value = dt[0];
			if(dt[0] == 'I')
			document.getElementById('drqmhdr_querystatusd').value = 'Invalid';
			if(dt[0] == 'V')
			document.getElementById('drqmhdr_querystatusd').value = 'Valid';
			sresflg = 1;
			saveAndResume();
		}
		loadGrid(ret_val,qry_id,'defrepqrymaptlr');
	}
	if(returnValueFlag == 2)
	{
		var val_split = ret_val.split("~");
		if(val_split[0] == 'I')
		{
			document.getElementById("drqmhdr_querystatus").value = "Invalid";	
		}
		else
		{
			document.getElementById("drqmhdr_querystatus").value = "Valid";
		}
		loadGrid(ret_val,qry_id,'defrepqrymaptlr');
	}
}


function fetchqrydata()
{ //selectqueryfielddata();
     seleqry=document.getElementById('drqmhdr_query').value;
	//alert(seleqry);
	var len=Number(seleqry.length);
	var endpos = seleqry.indexOf("from");
	//alert(endpos);
    var res = seleqry.substring(7, endpos-1);
	var ttl= res.split(",");
	 
	var cltypestr="";
	var widthstr="";
    var alignstr="";
	var dttypstry="";
    mygrid = new dhtmlXGridObject('cour');
	for (i = 0; i < ttl.length; i++)
	{
       cltypestr=cltypestr+"ro,";
	   widthstr=widthstr+"100,";
	   alignstr=alignstr+"left,";
	   dttypstry=dttypstry+"varchar2,";
     }
   var rostr=cltypestr.substring(0, cltypestr.length-1);
   var wdstr=widthstr.substring(0, widthstr.length-1);
   var alstr=alignstr.substring(0, alignstr.length-1);
   var dtstr=dttypstry.substring(0, dttypstry.length-1);
   
   //alert(rostr);
   //mygrid.setImagePath("./codebase/imgs/");//path to images required by grid
 //  alert(res);
   var myarray = res.split(',');
   //alert(myarray);
   var sdf="";
   //alert("array length"+myarray.length);
   for(var i = 0; i < myarray.length; i++)
   {
	     var td=myarray[i];
		 var ss=td.split(".");
		// alert("after . split"+ss);
	     
			  //alert(myarray[i]);
			  
			 // alert(ss[1]+"i value="+i);
				var qr="select column_name from qurybuilddeftlr where column_code=trim('"+ss[1]+"')";
				//alert(qr);
				newExecuteQuery("defrepqrymaphdr","columname","jsplib/exeLoadData.jsp","n","MAN",'master',qr);
				//alert(getResultData);
				sdf=sdf+","+getResultData;
			  
			 
   }
  
  
 
//alert(sdf);
var coname=sdf.substring(1, sdf.length);
//alert(coname);
	mygrid.setHeader(coname);//set column names
	mygrid.setInitWidths(wdstr);//set column width in px
	mygrid.setColAlign(alstr);//set column values align
	mygrid.setColTypes(rostr);//set column types
	mygrid.setColSorting(dtstr);//set sorting
	mygrid.init();//initialize grid
	 //alert(seleqry);
	 newExecuteQuery("cour",'nill',"jsplib/exeLoadData.jsp","n","MAN",'detail',seleqry);
	 alert(getResultData);
	//mygrid.setSkin("dhx_skyblue");//set grid skin
	if(getResultData=='')
	{
		alert("No Data For This Query");
		
	}
	else{
	mygrid.loadXML('../../config/tempxml/'+getResultData);//load data
	gridObject=mygrid;
	}
	 document.getElementById("Run_Report_Pdf").style.display='';
	 document.getElementById("Run_Report_Excel").style.display='';
}

function repqry_tbljoincondAddRow()
{
	
	if(!chkQidAndAlias())
	{
		alert('Query Id And Alias Must Be Required');	
	}
	else 
	{
		addRowInGrid('repqry_tbljoincond');
	
		/*var repqry_tbljoincondObj=getGridObject('repqry_tbljoincond');
		var tableNameStr="";
		var rowNo=0;
		for(rowNo=0;rowNo<repqry_tbljoincondObj.getRowsNum()-1;rowNo++)
		{  //alert(""+rowNo);
			tableNameStr=tableNameStr+","+repqry_tbljoincondObj.cells(repqry_tbljoincondObj.getRowId(rowNo),getColumnNo(repqry_tbljoincondObj,'tqid')).getValue();
		}
		if(rowNo!=0)
		{
			//alert(tableNameStr+"=="+rowNo);
			repqry_tbljoincondObj.cells(repqry_tbljoincondObj.getSelectedId(),getColumnNo(repqry_tbljoincondObj,'selecttable')).setValue(tableNameStr);
		}*/
		
		var rowid = repqry_tbljoincondObj.getSelectedId();
		//alert(rowid);
		set_field_value("repqry_tbljoincond","tablesequence",seqcounter++,(rowid-1));
		set_field_value("repqry_tbljoincond","entdt",dt,(rowid-1));
		set_field_value("repqry_tbljoincond","entby",uentry,(rowid-1));

		
		
		//set_field_value("repqry_tbljoincond","entdt",dt,(rowid-1));
		//set_field_value("repqry_tbljoincond","entby",uentry,(rowid-1));
		
		
	}
	
}

function qrymaptlr_AddRow()
{
	//alert(defrepqrymaptlrObj.getSelectedId());
	
	setPropertyValue('defrepqrymaptlr' , 'drqm_cename','required','n');
	setPropertyValue('defrepqrymaptlr' , 'drqm_expression','required','n');

	addRowInGrid('defrepqrymaptlr');
	var rowid = defrepqrymaptlrObj.getSelectedId();
	//alert(rowid);
	set_field_value("defrepqrymaptlr","drqm_dispseq",counter++,(rowid-1));
	var qtype = document.getElementById("drqmhdr_querytype").value;
	
	set_field_value('defrepqrymaptlr','drqm_fieldseq',fldseq++,(rowid-1));
	set_field_value("defrepqrymaptlr","drqm_entdt",dt,(rowid-1));
	set_field_value("defrepqrymaptlr","drqm_entby",uentry,(rowid-1));

	
	if(qtype != 'OD')
	{
		set_field_value("defrepqrymaptlr","drqmalsogrpfld","Y",(rowid-1));
		set_field_value("defrepqrymaptlr","drqm_alsogrpfld","Y",(rowid-1));
	}
}

function datafilter_AddRow()
{
	addRowInGrid('datafiltermap');
	
	var gpObj = getGridObject('datafiltermap');
	
	
	var chkseq = get_field_value('datafiltermap','dfm_seqno',(gpObj.getSelectedId()-1));
	
	if(isBlank(chkseq))
	{
		set_field_value('datafiltermap','dfm_seqno',dfmseq,(gpObj.getSelectedId()-1));
		dfmseq++;
	}
	
	set_field_value("datafiltermap","dfm_entdt",dt,(gpObj.getSelectedId()-1));
	set_field_value("datafiltermap","dfm_entby",uentry,(gpObj.getSelectedId()-1));



}

/*function beforeAddRow(gridObj)
{
	//alert(rowvalueStr);
	return rowvalueStr;
	
}*/


function addrow_togs()
{
	addRowInGrid('groupingsets');
	var gpObj = getGridObject('groupingsets');
	seqno++;
	
	set_field_value('groupingsets','gs_seqno',seqno,(gpObj.getSelectedId()-1));
	set_field_value("groupingsets","gs_entdt",dt,(gpObj.getSelectedId()-1));
	set_field_value("groupingsets","gs_entby",uentry,(gpObj.getSelectedId()-1));
//	
	//var rowid = groupingsetsObj.getSelectedId();
	//alert('rowid');
	
//	setPropertyValue('groupingsets','gs_tablealiasname1','column_type', 'ed');
	var code='';
	
	//setTableQueryFields();
	
	
}


function setTableQueryFields()
{

	if(document.getElementById('drqmhdr_tabletype').value == 'ST')
	{
		document.getElementById('querynamelist').value = '';
		document.getElementById('tablenamelist').value = ','+document.getElementById('drqmhdr_tablecode').value+',';		
	}
	if(document.getElementById('drqmhdr_tabletype').value == 'SQ')
	{
		//document.getElementById('querynamelist').value = ','+document.getElementById('drqmhdr_tablecode').value+',';
		document.getElementById('tablenamelist').value = ','+document.getElementById('drqmhdr_tablecode').value+',';		
	}
	if(document.getElementById('drqmhdr_tabletype').value == 'MTQ')
	{
		var tblstrng="";
		var tbnm = '',tbtype='',qrystr='';		
		for(var i=0;i<repqry_tbljoincondObj.getRowsNum();i++)
		{
			
			tbnm   = get_field_value('repqry_tbljoincond','tqid',i);
			if(tbnm!="")
			{  //alert(t);
				tblstrng=tblstrng+""+tbnm+",";
			}
		}
		
		document.getElementById('tablenamelist').value = ","+tblstrng;
		//document.getElementById('querynamelist').value = ","+qrystr;	
		
	}
}


/*function checkGroupingSetsGrid()
{
	var gpObj = getGridObject('groupingsets');
	for(var i=0;i<gpObj.getRowsNum();i++)
	{
		if(get_field_value('groupingsets','gs_group1'
		
		
		
		
		
	}
	
}*/


function chkQidAndAlias()
{
 	var qid =document.getElementById('drqmhdr_defid').value;
	var qalias = document.getElementById('drqmhdr_aliasname').value;
	
	if(isBlank(qid) || isBlank(qalias))
	{
		return false;
	}
return true;	
	
}

function chkDotInExprss(cvalue)
{
		//alert(cvalue.indexOf('.'));
	if(cvalue.indexOf('.') >= 0)
	{
		//alert('Alias Name Do Not Contain . ');
		return true;
	}
return false;	
		
}



function chkSequnce(colnm ,rowno , colval)
{
	
	var srObj=getGridObject('defrepqrymaptlr');
	var dispseq = new Array(40);
	var cmplt=0;
	var cnt=0;
 
	for(var i=0;i<srObj.getRowsNum();i++)
	{
		var t=get_field_value('defrepqrymaptlr','drqm_select',i);
	
		if(Number(t))
		{ 
			if(Number(colval)==Number(get_field_value('defrepqrymaptlr',colnm,i))&& i!=rowno-1)
				   {
					showAlert("Duplicate Row Value!","","",1);
					return false;
				   }
		   } 
			   
	}
return true;	
}


function checkColumnUnique(qid , name , type , rwn)
{
	var qry = '';
	if(type == 'alias')
	{
		qry  = "select count(*) from defrepqrymaptlr where drqm_fieldalias = '"+name+"' ";	
	}
	newExecuteQuery("defrepqrymaptlr",'',"jsplib/exeLoadData.jsp","n","MAN",'detail',qry);
	if(getResultData > 0)
	return false;
	
return true;	
	
}



function beforeDeleteEntry()
{
	
	//alert("before");
	//validations before deleting the entire entry
	var ttype = document.getElementById('drqmhdr_tabletype').value;
	var qid = document.getElementById('drqmhdr_defid').value;
	var qry0='';
		
	qry0 = "select count(1) from REPQRY_TBLJOINCOND where instr(TBLCOLUMN1,'"+qid+"') OR instr(JOINCOLUMN1,'"+qid+"') OR instr(TBLCOLUMN2,'"+qid+"') OR instr(JOINCOLUMN2,'"+qid+"') OR instr(TBLCOLUMN3,'"+qid+"') OR instr(JOINCOLUMN3,'"+qid+"') OR instr(TBLCOLUMN4,'"+qid+"') OR instr(JOINCOLUMN4,'"+qid+"') OR instr(TBLCOLUMN5,'"+qid+"') OR instr(JOINCOLUMN5,'"+qid+"') ";
	newExecuteQuery("repqry_tbljoincond",'',"jsplib/exeLoadData.jsp","n","MAN",'detail',qry0);
	if(Number(getResultData) > 0)
	{
		alert('You Can Not Delete This Query Because This Query Is Used In Another Query');	
		return false;
	}
	else
	{
		qry0 = "select count(1) from DEFREPQRYMAPTLR where instr(DRQM_CEALIASCODE,'"+qid+"') != 0";
		newExecuteQuery("defrepqrymaptlr",'',"jsplib/exeLoadData.jsp","n","MAN",'detail',qry0);
		if(Number(getResultData) > 0)
		{
			alert('You Can Not Delete This Query Because This Query Is Used In Another Query');	
			return false;
		}
	}

return true;
	
}

function afterDeleteEntry()
{
	
	//alert("after");
	
	//code for after deleting the entry
	var qid = document.getElementById('drqmhdr_defid').value;
	var qry1 = "delete from QURYBUILDDEFHDR where QRYBDDEF_TABLECODE = '"+qid+"'";
	newExecuteQuery("qurybuilddefhdr",'',"jsplib/exeLoadData.jsp","n","MAN",'detail',qry1);
	
	qry1 = "delete from QURYBUILDDEFTLR where TABLE_CODE = '"+qid+"'";
	newExecuteQuery("qurybuilddeftlr",'',"jsplib/exeLoadData.jsp","n","MAN",'detail',qry1);
	
	
	qry1 = "drop view "+qid+"";
	newExecuteQuery("qry1",'',"jsplib/exeLoadData.jsp","n","MAN",'detail',qry1);
	
}

