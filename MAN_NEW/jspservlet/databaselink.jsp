<%	
	/*
	String path=(String)session.getAttribute("p_path");
	String textFile=commonClasses.createFormTextFile.writeFormTextFile(path+"config//MAN//","stdfunctions.xml"); 
	*/
%>
<html>
<head>
	<jsp:include page="../../jsplib/header_lib.jsp" flush="false"></jsp:include>
	<script>
		function extraOnProgramLoad()
		{
			//alert("In Onload");
			//document.getElementById('Return').style.display = '';
			//document.getElementById('Return').onclick=function(){CloseWindow();}
		}
		
		function extraOnFieldFocus(currentObject)
		{
			
		}
		
		function extraOnFieldBlur(currentObject)
		{
			//checking for only space
			if((currentObject.value).indexOf(" ")>-1)
			{
				alert("Space Not Allowed");
				validFieldFlag=1;
				validFlag=1;
				currentObject.focus();
				currentObject.value = "";
				return false;
			}
			else//checking for is a code field
			{	
				//alert("In else");
				var count = 0;
				len = (currentObject.value).length;
				for(var i=0;i<len;i++)
				{
					charv = (currentObject.value).charCodeAt(i);
					//alert(charv);
					if((charv >= 48 && charv <= 57) || (charv >= 65 && charv <= 90) || (charv >= 97 && charv <= 122) || (charv == 95) || (charv == 46))
					{
						//alert("NO");
						//count++;
					}
					else
					{
						count++;
					}
				}
				//alert("count "+count);
				if(count>0)
				{
					alert("You Cannot Enter Special Characters,It Is a Code Field");
					validFieldFlag=1;
					validFlag=1;
					currentObject.focus();
					currentObject.value = "";
					return false;
				}
			}
			
			
			if(currentObject.id == "dblink_name")
			{
				
				var given_link = document.getElementById("dblink_name").value;
				given_link = given_link.toUpperCase();
				document.getElementById("dblink_name").value = given_link;
			}
		}
		
		function extraDoOnCheck(rowId, cellInd, state)
		{
			
			
		}
		function preValidation(gridobj,rowno,colno,colnm,colval)
		{
			//cursor on first editable column of last row at that time if validation not required of that column 
			//then this last row delete using this doOnPreValidation function can do
			var status=doOnPreValidation(gridobj,rowno,colno,colnm,colval); 
			return status;
		}
		
		function doOnExtraCellFocus(gridobj,rowno,colno,colnm,colval)
		{
			
		
		}
		
		function extra_cell_validation(gridobj,rowno,colno,colnm,colval)
		{
			var status=doOnExtraCellValidation(gridobj,rowno,colno,colnm,colval);
			return status;
		}
		
		function doOnRowSelected(id)
		{
			
			doOnRowSelected_V1(this);
		}
		
		function myKeyListener(ev,sad)
		{
			return;
		}
		
		function save_fun()
		{  	
			doOnSave();
		}
		 
		function afterExecuteQuery(tableName)
		{  
			
		}
		
		function loadAll()
		{
			//alert("In load");
		}
		function test_Create()
		{
			//alert("In test Create");
			var dblink_name = document.getElementById("dblink_name").value;
			//alert(dblink_name);
			var usernm = document.getElementById("tstuser").value;
			var pass = document.getElementById("pass").value;
			var ip = document.getElementById("name_ip").value;
			var port = document.getElementById("port").value;
			var sid = document.getElementById("orcl_sid").value;
			
			if(dblink_name=="" || usernm == "" || pass == "" || ip == "" || port =="" || sid == "")
			{
				alert("Please Fill All The Fields");
			}
			else
			{	
			
				var chk_dblink = "select db_link from all_db_links where owner = (select user from dual)";
				newExecuteQuery("chk_dblink","","jsplib/exeLoadData.jsp","n","MAN",'master',chk_dblink);
				//alert("chk_dblink "+getResultRowData);
				
				//var given_link = "link_to_"+usernm;
				var given_link = dblink_name;
				given_link = given_link.toUpperCase();
				//alert("given_link "+given_link);
				
				var flg = 0;
				var all_links = getResultRowData.split("#");
				//alert("all_links "+all_links);
				for(var i=1;i<all_links.length-1;i++)
				{
					//alert(all_links[i]);
					if(all_links[i] == given_link)
					{
						flg = 1;
					}
				}
				
				//check if link is already present in database
				if(flg == 1)
				{
					alert("Databse Link is Already Present In DataBase");
				}
				else
				{
				
					var qry_dblink = "CREATE DATABASE LINK "+dblink_name+" CONNECT TO "+usernm+" IDENTIFIED BY "+pass+" USING '"+ip+":"+port+"/"+sid+"'";
					//alert("qry_dblink "+qry_dblink);
					newExecuteQuery("qry_dblink","","jsplib/exeLoadData.jsp","n","MAN",'master',qry_dblink);
					//alert(getResultData);
				
					var test_dblink = "select testDblink('"+dblink_name+"') from dual";
					newExecuteQuery("test_dblink","","jsplib/exeLoadData.jsp","n","MAN",'master',test_dblink);
					//alert("test_dblink "+getResultData);
					
					if(getResultData == "CONN")
					{
						alert("Connection of Database Link Could Not Be Obtained");
					}
					else if(getResultData == "NO_DATA")
					{
						alert("Link Created But Records Not Fetched With Given Database Link");
					}
					else if(getResultData == 'ERR')
					{
						alert("Link Created But Error Occured While Connecting To Database Link")
					}
					else if(getResultData == 'SUCC')
					{
						alert("Database Link Successfully Created And Tested");
					}
					else 
					{
						alert("Problem While Creating Database Link");
					}
				}
			}//end of else statement
		}
		
	</script>
	<link rel="stylesheet" href="../../csslib/common.css">
	<title>Database Link</title>
</head>
<body class="form_bgcolor" onLoad="loadAll()">
	<form id="databaselink" name="databaselink" method="post" action="../../jsplib/commonSaveData.jsp">
	<jsp:include page="../../jsplib/header_frm.jsp" flush="false"></jsp:include>
	<br>
	<input type="hidden" id="userentryby" name="userentryby"/>
	<center>
	<table>
	
		<tr>
			<td align="right">
				<label id="lbl_tstuser">DB Link Name:</label>	
			</td>
			<td>			
				<input type="text" name="dblink_name" id="dblink_name" class="largecodechar_property" onFocus="doOnFieldFocus(this)" onBlur="doOnFieldBlur(this)">
			</td>
		</tr>
	
		<tr>
			<td align="right">
				<label id="lbl_tstuser">Test User :</label>	
			</td>
			<td>			
				<input type="text" name="tstuser" id="tstuser" class="largecodechar_property" onFocus="doOnFieldFocus(this)" onBlur="doOnFieldBlur(this)">
			</td>
		</tr>
		
		<!--<tr>
			<td align="left">&nbsp;</td>
		</tr>-->
		
		<tr>					
			<td align="right">
				<label id="lbl_pass">Password :</label>
			</td>
			<td>		
				<input type="password" name="pass" id="pass"  class="smallnmordesc_property" onFocus="doOnFieldFocus(this)" onBlur="doOnFieldBlur(this)">		
			</td>
		</tr>
		
		<tr>
			<td align="right">
				<label id="lbl_name_ip">HostName/IP :</label>	
			</td>
			<td>
				<input name="name_ip" id="name_ip"  class="smallnmordesc_property" onFocus="doOnFieldFocus(this)" onBlur="doOnFieldBlur(this)">
			</td>
		</tr>
		
		<tr>
			<td align="right">
				<label id="lbl_port">Port :</label>	
			</td>
			<td>
				<input name="port" id="port" class="smallnmordesc_property" onFocus="doOnFieldFocus(this)" onBlur="doOnFieldBlur(this)">
			</td>
		</tr>
		
		<tr>
			<td align="right">
				<label id="lbl_orcl_sid">Oracle SID :</label>	
			</td>
			<td>
				<input name="orcl_sid" id="orcl_sid" class="smallnmordesc_property" onFocus="doOnFieldFocus(this)" onBlur="doOnFieldBlur(this)">
			</td>
		</tr>
		
	</table>
	<table>
		<tr>
			<td>
				<input type="button" value="Test And Create"  id="test_create" name="test_create" onFocus="doOnFieldFocus(this)" onBlur="doOnFieldBlur(this)" onClick="test_Create()"/>
				<input type="button" value="Close"  id="Close" name="Close" onFocus="doOnFieldFocus(this)" onBlur="doOnFieldBlur(this)" onClick="CloseWindow()"/>
			</td>
		</tr>
	</table>
	</center>
	
	
	<table id="hidden_tab" name="hidden_tab">
	</table>

	</form>
</body>
</html>