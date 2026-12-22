<%
	System.out.println("-------------------In commonDisplay.jsp------------------");
	
	String param = request.getParameter("param");
	System.out.println("param "+param);
	String qry_id = request.getParameter("qr_id");
	System.out.println("qry_id "+qry_id);
	
	//Object car = request.getParameter("obj");
	//System.out.println("Car Obj "+car);
	
	//String[] param11 = request.getParameterValues("arr");
	//System.out.println("param "+param11[0]);
	
	/*
	String path=(String)session.getAttribute("p_path");
	String textFile=commonClasses.createFormTextFile.writeFormTextFile(path+"config//MAN//","stdfunctions.xml"); 
	*/
%>
<html>
<head>
	<jsp:include page="../../jsplib/header_lib.jsp" flush="false"></jsp:include>
	<script src="../js/commonDisplay.js"></script>
	<script>
	var curr_orcl_sequence = "";
	var param  = "";
	var st='';
	var dm='';
	var car_obj;
		function extraLoad()
		{
			var q_id = '<%=qry_id%>';
			param = '<%=param%>';
			var entryby = document.getElementById('entryby').value;
			var qry_orcl_seq = "select QUERY_TRANSACTID.nextval from dual";
			newExecuteQuery("qry_orcl_seq","","jsplib/exeLoadData.jsp","n","MAN",'master',qry_orcl_seq);
			curr_orcl_sequence = getResultData;
			var call_proc = "generate_query('"+q_id+"',"+curr_orcl_sequence+",'"+param+"','"+entryby+"')";
			//console.log('Procedure '+call_proc);
			call_ajax(call_proc);
			//console.log('Return Result :-'+getResultData);
			if(getResultData.indexOf('Success')!=-1)
			{
				var qry_chkstatus="select cast(MESSAGE as varchar2(4000)) as col,STATUS from QUERY_STATUS where NUMID = "+curr_orcl_sequence;
				newExecuteQuery("qry_chkstatus","","jsplib/exeLoadData.jsp","n","MAN",'master',qry_chkstatus);	
				//console.log('Return Status :-'+getResultData);
				var qry_ret = getResultData.split("~"); 
				if(qry_ret[1] == "E")
				{
					document.getElementById("drqmhdr_querystatus").value = "ERROR";
					st = 'I';
					dm = 'I';
				}
				else
				{
					document.getElementById("drqmhdr_querystatus").value = "Successful";
					st = 'V';
					dm = 'V';
				}	
				document.getElementById("drqmhdr_query1").value = qry_ret[0];
				st = st+'~'+curr_orcl_sequence+"~"+"Y";
				window.returnValue = st;
				setWindowReturnValue(st);
			}
			else
			{
				alert("Error while Executing Procedure");
			}
		}
		
		function return1()
		{
			st = "";
			st = dm;
			st = st+'~'+curr_orcl_sequence+"~"+"N";
			window.returnValue = st;
			setWindowReturnValue(st);
			window.close();
		}
		
		function showData()
		{
			var status = document.getElementById("drqmhdr_querystatus").value;
			if(status == "Successful")
			{
				st = "";
				st = dm;
				st = st+'~'+curr_orcl_sequence+"~Y";
				window.returnValue = st;
				setWindowReturnValue(st);
				window.close();
			}
			else
			{
				alert("You Cannot View The Data As It Generates Error");
			}
		}
	</script>
	<link rel="stylesheet" href="../../csslib/common.css">
	<title>Query Status</title>
</head>
<body class="form_bgcolor" onLoad="doOnProgramLoad();extraLoad()">
	<form id="commonDisplay" name="commonDisplay" method="post" action="../../jsplib/commonSaveData.jsp">
	<jsp:include page="../../jsplib/header_frm.jsp" flush="false"></jsp:include>
	<br>
	<input type="hidden" id="userentryby" name="userentryby"/>
	<center>
	<table>
			<tr>
			
			 	 <td>
 					<label id="lbl_drqmhdr_querystatus">Query Status</label>	
			     </td>
				 <td>
					<input name="drqmhdr_querystatus" id="drqmhdr_querystatus"  class="largecodechar_property" onFocus="doOnFieldFocus(this)" onBlur="doOnFieldBlur(this)" disabled="disabled">
				 </td>
			</tr>
			<tr>
					 <td align="left">
							<label id="lbl_qgstatus">Generated Query/Errors</label>	
					 </td>
					 <td align="right"><textarea rows="4" cols="90" name="drqmhdr_query1" id="drqmhdr_query1" readonly="readonly" onFocus="doOnFieldFocus(this)" onBlur="doOnFieldBlur(this)">	
						 </textarea>
					 </td>
			</tr>
			<tr>
			  		 <td>
					 </td>
					 <td align='right'>
					 		<textarea rows="4" cols="90" name="drqmhdr_query2" id="drqmhdr_query2" readonly="readonly" onFocus="doOnFieldFocus(this)" onBlur="doOnFieldBlur(this)">	
						 	</textarea>
					 </td>			  		
			</tr>
			<tr>
			  		 <td>
					 </td>	
					 <td align='right'>
					 		<textarea rows="4" cols="90" name="drqmhdr_query3" id="drqmhdr_query3" readonly="readonly" onFocus="doOnFieldFocus(this)" onBlur="doOnFieldBlur(this)">	
						 	</textarea>
					 </td>			  		
			</tr> 
			<tr>
					 <td>
					 </td>
					 <td align="center">
					 	<input type="button" value="Return"  id="return"  name="return" onFocus="doOnFieldFocus(this)" onBlur="doOnFieldBlur(this)" onClick="return1()"/>
						<input type="button" value="Show Data"  id="showdata"  name="showdata" onFocus="doOnFieldFocus(this)" onBlur="doOnFieldBlur(this)" onClick="showData()"/>
					 </td>
			</tr>
	</table>
	<!--<table>
		<tr>
			<td>
				<input type="button" value="Showdata"  id="showdata"  name="showdata" onFocus="doOnFieldFocus(this)" onBlur="doOnFieldBlur(this)" onClick="showvalue()"/>
			</td>
		</tr>
	</table>-->
	</center>
	
	<!--<jsp:include page="../../jsplib/footer_frm.jsp" flush="false"></jsp:include>-->
	<table id="hidden_tab" name="hidden_tab">
	</table>

	</form>
</body>
</html>