var entry_date;
var entry_time;
var filename;
var fullpath;

function extraOnProgramLoad()
{
	projectIni=setIniIdValue();
	entry_date=document.getElementById('entrydate').value;
	entry_date=entry_date.replace('/','_');
	entry_date=entry_date.replace('/','_');
	entry_date=entry_date.replace('/','_');
	entry_time=getCurTime();
	entry_time=entry_time.replace(':','_');
	entry_time=entry_time.replace(':','_');
	entry_time=entry_time.replace(':','_');	
	filename=getIniIdValue('username')+"_"+entry_date+"_"+entry_time+".dmp";
	fullpath=document.getElementById('bkppath').value;
	fullpath=fullpath+"DATABASE_BACKUP/"+filename;
	document.getElementById('lbl_bkppath').innerHTML =fullpath;
	document.getElementById('bkppath').value=fullpath;
}

function extraOnFieldFocus(curObj)
{
}

function extraOnFieldBlur(curObj)
{  	
}
function extraDoOnCheck(rowId, cellInd, state)
{
	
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
	var status=doOnExtraCellValidation(gridobj,rowno,colno,colnm,colval);

  return status;
}

function doOnRowSelected(id)
{
  	doOnRowSelected_V1(this);
}
function myKeyListener(ev,key)
{
  return ;
}
function save_fun()
{
	
	doOnSave();  
}

function afterExecuteQuery(tableName)
{
}

function doOnMyAfterSave()
{
	//give filenae
	var insertQry="insert into dbbkp_hdr_gen(BKP_PATH, BKP_ENTRYTIME, BKP_FILENAME, BKP_ENTBY, BKP_ENTDT, BKP_AUTHBY, BKP_AUTHDT, BKP_STATUS, BKP_COMCD) ";
	insertQry=insertQry+" values('"+document.getElementById("bkppath").value+"','"+getCurTime()+"','"+fullpath+"','";
	insertQry=insertQry+document.getElementById("entryby").value+"',to_date('"+document.getElementById("entrydate").value+"','dd/mm/yyyy'),'";
	insertQry=insertQry+document.getElementById("entryby").value+"',to_date('"+document.getElementById("entrydate").value+"','dd/mm/yyyy'),";
	insertQry=insertQry+"'A','"+document.getElementById("company").value+"') ###";
	document.getElementById('hid_all_str').value=insertQry;	
	var url=document.URL;
	url = url.substring(0,url.indexOf(projectName)+projectNameLength)+"/jsplib/backup.jsp?filename="+fullpath+"&path="+document.getElementById('bkppath').value+"&entryby="+document.getElementById('entryby').value+"&user="+getIniIdValue('username')+"&password="+getIniIdValue('password');
	document.getElementById("callUrl").value=url;
}

function getCurTime()
{
		var hh=new Date().getHours();
			if(hh<=9)
				hh="0"+hh;
		var mm=new Date().getMinutes();
			if(mm<=9)
				mm="0"+mm;
		var ss=new Date().getSeconds();
			if(ss<=9)
				ss="0"+ss;		
				return(hh+":"+mm+":"+ss); 
}