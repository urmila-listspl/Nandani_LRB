<%
String param = request.getParameter("param");
String module = request.getParameter("module");
System.out.println("In query report definition master jsp page.....................:-"+param+" "+module);

%>


<%@ page contentType="text/html; charset=iso-8859-1" language="java" import="java.sql.*" errorPage=""%>
	<link rel="stylesheet" href="../../csslib/common.css">
	<link rel="stylesheet" type="text/css" href="../../jslib/dhtmlxSuite_v412_pro/codebase/dhtmlx.css">
	<script type="text/javascript" src="../../jslib/dhtmlxSuite_v412_pro/codebase/dhtmlx.js"></script>
	<script src="../js/queryrept_prmtl1_gen.js"></script>
	<script src="../js/queryrept_defmst_gen.js"></script>
	<script src="../../jslib_fin/library.js"></script>
	<script src="../../jslib_fin/keyListener.js"></script>
	<script src="../../jslib_fin/gridFunctions.js"></script>
	<script type="text/javascript">
	function setvalues()
	{
		var module = '<%=request.getParameter("module")%>';
		var param  = '<%=request.getParameter("param")%>';
		document.getElementById('module_name').value = module;
		document.getElementById('qrdf_qrytorept').value = param;
		
		//alert(mm );
	}
	
	</script>
<html>
<head>
<title>Build Report Using Sql Query</title>
</head>
   <body class="form_bgcolor" onLoad="setvalues();doOnLoad()">
   	<form  method="post" action="../../jsplib/saveData.jsp"  id="queryrept_defmst_gen_frm" title="Query Definer">
    <jsp:include page="../../jsplib/header_frm.jsp"/>    			
  			<table class="for_tabledata_right">
				<center>
				<!--<tr>
				<td><label id="lbl_qrdf_module">Module Name</label></td>
				   <td align="left" colspan="2"> 
						<input type="text" name="qrdf_module" id="qrdf_module" onBlur="callValidate(this)" onFocus="getfocus(this)" class="smallcodechar_property" >
						<input type="text" name="qrdf_descm" id="qrdf_descm" class="nmordesc_property" onBlur="callValidate(this)" onFocus="getfocus(this)" disabled >
 				    </td>	
				</tr>-->   
				 <tr> 
						<td><label id="lbl_qrdf_prgid">Query ID</label>
						</td>
						  <td class="for_tabledata_left" colspan="2">
									<input type="text" name="qrdf_prgid" id="qrdf_prgid" onBlur="callValidate(this)" onFocus="getfocus(this)" class="largecodechar_property" maxlength=200> 
									<input type="text" name="qrdf_desc" id="qrdf_desc" class="nmordesc_property" onBlur="callValidate(this)" onFocus="getfocus(this)"> 
				      	   </td>							
						   <td align="left">
						       <input type="button" id="copy_other_query" class="for_verylargebutton" value="Copy Data Of Other Query" onClick="copy_other_query_fun()">
						   </td>
           	      </tr>
					<tr>
							<td class="for_tabledata_right">
								<label id="lbl_qrdf_filename">Generated File Name</label></td>
							<td class="for_tabledata_left" colspan="2">
								<input type="text" name="qrdf_filename" id="qrdf_filename" onBlur="callValidate(this)" onFocus="getfocus(this)" class="nmordesc_property" disabled>
					</tr>
					<tr>
							<td class="for_tabledata_right">
									<label id="lbl_qrdf_expdata">Allow Export Data To Excel Sheet</label></td>
								 <td class="for_tabledata_left" colspan="2">
									 <select name="qrdf_expdata" id="qrdf_expdata" >
										  <option value="Y" selected>Yes</option>
										  <option value="N">No</option>
									 </select>		
									<label id="lbl_qrdf_prmappl">Parameter Appl</label>
									 <select name="qrdf_prmappl" id="qrdf_prmappl" >
										  <option value="Y" selected>Yes</option>
										  <option value="N">No</option>
									 </select>		
								</td>
			      </tr>
				     <tr>
					<td><label id="lbl_qrdf_dbprocwithprm">Database Procedure With Parameter</label></td>
					  <td>
						<!--input type="text" name="qrdf_dbprocwithprm" id="qrdf_dbprocwithprm" onBlur="callValidate(this)" onFocus="getfocus(this)" class="nmordesc_property"--> 
				        <textarea name="qrdf_dbprocwithprm"  cols="80"  rows="2" wrap="ON" id="qrdf_dbprocwithprm" onBlur="callValidate(this)" onFocus="getfocus(this)"></textarea> 
					  </td>
				</tr>
				 <tr rowspan="3">
					<td><label id="lbl_qrdf_qrytoexecute">Query To Execute</label></td>
					<td> <!-- class="nmordesc_property" --> 
				     <textarea name="qrdf_qrytoexecute" cols="80" rows="4" wrap="ON" id="qrdf_qrytoexecute" onFocus="getfocus(this)"></textarea> 
					</td>
				 </tr>	
				 <tr rowspan="3">
					<td><label id="lbl_qrdf_where">Query 1  To Execute</label></td>
					<td> <!-- class="nmordesc_property" --> 
				     <textarea name="qrdf_where"  cols="80"  rows="2" wrap="ON" id="qrdf_where" onFocus="getfocus(this)"></textarea> 
					</td>
				 </tr>	
				 <tr rowspan="3">
					<td><label id="lbl_qrdf_orderby">Query 2  To Execute</label></td>
					<td> <!-- class="nmordesc_property" --> 
				     <textarea name="qrdf_orderby"  cols="80"  rows="2"  wrap="ON" id="qrdf_orderby" onFocus="getfocus(this)"></textarea> 
					</td>
				 </tr>	
   				</table>
				 <table>
				   <tr>
				  	<jsp:include page="queryrept_prmtl1_gen_frm.jsp"/>
				 </tr>
				 </table>
				 <table class="for_tabledata_right">
				 <tr>
				 <td>
				 </td>
				  <td align="center"><label id="lbl_qrgc_colwidth">Width</label></td>
				  <td align="center"><label id="lbl_qrgc_colalign">Align</label></td>
				  <td align="center"><label id="lbl_qrgc_coltype">Type</label></td>
				  <td align="center"><label id="lbl_qrgc_colsplitat">Split At</label></td>
				  <td align="right"><label id="lbl_qrgc_colpstoothqry">Pass To Another Query</label></td>
				  <td align="center"><label id="lbl_qrgc_aggregatefun">Aggregate Function</label></td>
				 </tr>
				 <tr class="for_tabledata_right">
					<td class="for_tabledata_right"><label id="lbl_default">Default</label></td>
					<td class="for_tabledata_left">
						<input type="text" name="qrgc_colwidth1" id="qrgc_colwidth1" onBlur="callValidate(this)" onFocus="getfocus(this)" class="smallcodechar_property">  
					</td>
					<td>
							<select name="qrgc_colalign1" id="qrgc_colalign1" onBlur="callValidate(this)" onFocus="getfocus(this)" class="smallcodechar_property">
							<option value="L">Left</option>
							<option value="C">Center</option>
							<option value="R">Right</option>
					</select>
					</td><td>
					<select name="qrgc_coltype1" id="qrgc_coltype1" onBlur="callValidate(this)" onFocus="getfocus(this)" class="smallcodechar_property">
							<option value="varchar2">Varchar2</option>
							<option value="number">Number</option>
							<option value="date">Date</option>
							<option value="real">Real</option>
					</select>
						</td><td>
						<input type="text" name="qrgc_colsplitat1" id="qrgc_colsplitat1" onBlur="callValidate(this)" onFocus="getfocus(this)" class="smallcodechar_property"> 
						</td><td>
						<select name="qrgc_colpstoothqry1" id="qrgc_colpstoothqry1" onBlur="callValidate(this)" onFocus="getfocus(this)" class="largecodechar_property">
							<option value="Y">Yes</option>
							<option value="N">No</option>
						</select>
						</td><td>
						<select name="qrgc_aggregatefun1" id="qrgc_aggregatefun1" onBlur="callValidate(this)" onFocus="getfocus(this)" class="largecodechar_property">
							<option value="S">Sum</option>
							<option value="A">Avg</option>
							<option value="C">Count</option>
							<option value="M">Min</option>
							<option value="X">Max</option>
							<option value="N">None</option>
						</select>
					</td>
				 </tr>
				 </table>
				 <table border="1px">
				 		<tr bordercolor="#B1C3BE">
							<td>
							    <table>
								<tr>
									<td>
									  <label id="lbl_cols"><b>Columns</b></label>
									 </td>
									<td align="right">
										<input type="button" id="but_Add1" name="but_Add1" value="Add Row" onClick="AddRow2_queryrept_defmst_gen()" class="for_smallbutton">
									</td>
								</tr>
								     <tr bordercolor="#CCCCCC" >
										  <td height="25" colspan="10" class="for_tabledata_left">											
										    	<div id="queryrept_grdcltl2_gen" name="queryrept_grdcltl2_gen" height="300" width="900"></div>
										  </td>
								  </tr>
							    </table>
						    </td>
					   </tr>
				   </table>
				    <table border="1px" style="display:none">
				 		<tr bordercolor="#B1C3BE">
							<td>
							    <table>
								<tr>
									<td>
									  <label id="lbl_cols"><b>Linked Queries</b></label>
									 </td>
									<td align="right">
										<input type="button" id="but_Add2" name="but_Add2" value="Add Row" onClick="AddRow3_queryrept_defmst_gen()" class="for_smallbutton">
									</td>
								</tr>
								     <tr bordercolor="#CCCCCC" >
										  <td height="25" colspan="10" class="for_tabledata_left">											
										    	<div id="query_linkquery" name="query_linkquery" height="300" width="900"></div>
										  </td>
								  </tr>
							    </table>
						    </td>
					   </tr>
				   </table>
				 <table>
				   <tr class="for_tabledata_left">
								<td>
								       <input name="qrdf_qrytorept " type="hidden" id="qrdf_qrytorept">
										<input name="qrdf_entryby" type="hidden" id="qrdf_entryby">
										<input name="qrdf_entrydate" type="hidden" id="qrdf_entrydate">
										<input name="qrdf_authby" type="hidden" id="qrdf_authby">
										<input name="qrdf_authdate" type="hidden" id="qrdf_authdate">
										<input name="qrdf_entrystatus" type="hidden" id="qrdf_entrystatus">
										<input name="qrdf_module" type="hidden" id="qrdf_module">
										<input name="module_name" type="hidden" id="module_name" value="" />
										
							   </td>
				  </tr>
				</table>
				<!--<input type="button" id="b1" class="for_smallbutton" value="Test" onClick="call_qryfn()">-->
				
				<input type="button" id="savengenerate" value="Save And Generate" onClick="save_fun()" class="for_verylargebutton" >
				 <jsp:include page="../../jsplib/footer_frm.jsp"/>
			 <table id="hidden_tab"></table>
		 </form>
	 </body>
</html>  
